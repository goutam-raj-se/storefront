import { render, screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { vi } from "vitest";
import ForgetPasswordForm from "@/module/auth/templates/forget-password-form";
import { routes } from "@/config/routes";
import { mockRouter } from "@/tests/utils/mock-next-navigation";

const mutateMock = vi.fn();
let isPending = false;

vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useForgetPasswordMutation: {
			mutate: (...args: any[]) => mutateMock(...args),
			get isPending() {
				return isPending;
			},
		},
	}),
}));

const getEmailInput = () => screen.getByRole("textbox", { name: /email/i });
const getSubmitButton = () => screen.getByTestId("forgot-password-button");

describe("Forget password form template", () => {
	const userEmail = "user@test.com";
	let user: UserEvent;

	beforeEach(() => {
		vi.clearAllMocks();
		isPending = false;

		user = userEvent.setup();
	});

	it("renders heading, back button & email input", () => {
		render(<ForgetPasswordForm />);

		expect(screen.getByRole("heading", { name: /forgot password/i })).toBeInTheDocument();
		expect(screen.getByTestId("go-back-button")).toBeInTheDocument();
		expect(getEmailInput()).toBeInTheDocument();
		expect(getSubmitButton()).toBeInTheDocument();
	});

	it("navigates back to sign-in when clicking Go Back", async () => {
		render(<ForgetPasswordForm />);

		await userEvent.click(screen.getByTestId("go-back-button"));

		expect(mockRouter.push).toHaveBeenCalledWith(routes.auth.signIn);
	});

	it("disables button if email is not valid or empty", async () => {
		render(<ForgetPasswordForm />);

		const submitBtn = getSubmitButton();
		const emailInput = getEmailInput();

		// initially disabled
		expect(submitBtn).toBeDisabled();

		await user.type(emailInput, userEmail);

		// now enabled
		expect(submitBtn).not.toBeDisabled();
	});

	it("calls mutate with correct payload", async () => {
		render(<ForgetPasswordForm />);

		const emailInput = getEmailInput();
		await user.type(emailInput, userEmail);

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mutateMock).toHaveBeenCalledTimes(1);
			expect(mutateMock).toHaveBeenCalledWith({ email: userEmail }, expect.any(Object));
		});
	});

	it("shows loader and disables button when mutation pending", async () => {
		isPending = true;

		render(<ForgetPasswordForm />);

		const emailInput = getEmailInput();
		await user.type(emailInput, userEmail);

		const submitBtn = getSubmitButton();
		await user.click(submitBtn);

		expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();
		expect(submitBtn).toBeDisabled();
	});

	it("shows success message after onSuccess and hides submit button", async () => {
		mutateMock.mockImplementation((_data, { onSuccess }: any) => {
			onSuccess();
		});

		render(<ForgetPasswordForm />);

		await userEvent.type(getEmailInput(), userEmail);

		await userEvent.click(getSubmitButton());

		await waitFor(() => {
			expect(screen.getByText(/email sent successfully/i)).toBeInTheDocument();

			// Submit button should now be hidden
			expect(screen.queryByRole("button", { name: /forgot password/i })).not.toBeInTheDocument();
		});
	});

	it("shows field error message returned by server", async () => {
		const fakeError = {
			response: {
				data: {
					message: "User does not exist",
				},
			},
		};

		mutateMock.mockImplementation((_data, { onError }: any) => {
			onError(fakeError);
		});

		render(<ForgetPasswordForm />);

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		expect(await screen.findByText(/user does not exist/i)).toBeInTheDocument();
	});

	it("falls back to generic error message if server response has no message", async () => {
		const fakeError = { response: { data: {} } };

		mutateMock.mockImplementation((_data, { onError }: any) => {
			onError(fakeError);
		});

		render(<ForgetPasswordForm />);

		await user.type(getEmailInput(), userEmail);

		await user.click(getSubmitButton());

		expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
	});
});
