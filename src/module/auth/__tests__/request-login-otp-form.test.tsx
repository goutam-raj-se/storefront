import { routes } from "@/config/routes";
import RequestLoginForm from "@/module/auth/templates/request-login-otp-form";
import { mockRouter } from "@/tests/utils/mock-next-navigation";
import { renderWithProviders } from "@/tests/utils/mock-providers";
import { mockQueryClient } from "@/tests/utils/mock-react-query";
import { screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { OTP_PURPOSE } from "@/module/auth/types";

/**

* ---------- Mocks ----------
*
* We'll mock:
* * useAuthAPI to return a useRequestSignInOtpMutation with mutate + isPending
* * react-query's useQueryClient to allow spying on setQueryData / setQueryDefaults 
*/

let isPending = false;
const mutateMock = vi.fn();

vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useRequestOtpMutation: () => ({
			mutate: mutateMock,
			get isPending() {
				return isPending;
			},
		}),
	}),
}));

const renderComponent = () => {
	return renderWithProviders(<RequestLoginForm />);
};

const getEmailInput = () => screen.getByRole("textbox", { name: /email/i });
const getSubmitButton = () => screen.getByTestId("send-otp-button");

describe("Request Login Form template", () => {
	const userEmail = "user@example.com";
	let user: UserEvent;

	beforeEach(() => {
		vi.clearAllMocks();
		isPending = false;
		user = userEvent.setup();
	});

	it("renders header, inputs and submit button", () => {
		renderComponent();

		// header
		expect(screen.getByRole("heading", { name: /sign in/i })).toBeInTheDocument();
		expect(screen.getByRole("link", { name: /sign in with a password/i })).toHaveAttribute("href", routes.auth.signIn);
		expect(screen.getByRole("link", { name: /sign in with a magic link/i })).toHaveAttribute(
			"href",
			routes.auth.requestLoginMagicLink
		);

		// email input
		expect(getEmailInput()).toBeInTheDocument();

		// submit button
		expect(getSubmitButton()).toBeInTheDocument();
	});

	it("disables submit button when email is invalid and enables when email is valid", async () => {
		renderComponent();

		const submitButton = getSubmitButton();
		const emailInput = getEmailInput();

		expect(submitButton).toBeDisabled();

		await user.type(emailInput, "invalid-email");
		expect(submitButton).toBeDisabled();

		await user.clear(emailInput);
		await user.type(emailInput, userEmail);

		await waitFor(() => {
			expect(submitButton).not.toBeDisabled();
		});
	});

	it("calls the mutate with valid payload", async () => {
		renderComponent();

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mutateMock).toHaveBeenCalledTimes(1);
			expect(mutateMock).toHaveBeenCalledWith(
				{
					identifier: userEmail,
					purpose: OTP_PURPOSE.LOGIN,
				},
				expect.any(Object)
			);
		});
	});

	it("shows loader and disables submit button when mutation is pending", async () => {
		isPending = true;
		renderComponent();

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(getSubmitButton()).toBeDisabled();
			expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();
		});
	});

	it("onSuccess sets the query data, shows message and redirects to OTP page", async () => {
		renderComponent();
		mutateMock.mockImplementation((_payload, { onSuccess }) => {
			onSuccess();
		});

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mockQueryClient.setQueryData).toHaveBeenCalledWith(["signInUserData"], expect.any(Object));

			expect(mockQueryClient.setQueryDefaults).toHaveBeenCalledWith(
				["signInUserData"],
				expect.objectContaining({ gcTime: expect.any(Number) })
			);

			expect(mutateMock).toHaveBeenCalledTimes(1);

			expect(mutateMock).toHaveBeenCalledWith(
				{
					identifier: userEmail,
					purpose: OTP_PURPOSE.LOGIN,
				},
				expect.any(Object)
			);
		});
		// calls routes.push after 300ms
		await waitFor(() => {
			expect(mockRouter.push).toHaveBeenCalledWith(routes.auth.verifyLoginOtp);
		});
	});

	it("onError displays default error message if error message is not provided", async () => {
		mutateMock.mockImplementation((_payload, { onError }) => {
			onError();
		});

		renderComponent();

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mockQueryClient.setQueryData).not.toHaveBeenCalled();

			expect(screen.queryByText(/something went wrong/i)).toBeInTheDocument();
		});
	});

	it("onError displays custom error message if error message is provided", async () => {
		// simulate axios error
		const fakeError = {
			response: {
				data: {
					message: "Custom error message",
				},
			},
		};

		mutateMock.mockImplementation((_payload, { onError }) => {
			onError(fakeError);
		});

		renderComponent();

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mockQueryClient.setQueryData).not.toHaveBeenCalled();

			expect(screen.queryByText(/custom error message/i)).toBeInTheDocument();
		});
	});
});
