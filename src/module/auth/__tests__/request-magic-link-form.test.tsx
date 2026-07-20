import { render, screen, waitFor } from "@testing-library/react";
import userEvent, { UserEvent } from "@testing-library/user-event";
import RequestMagicLinkForm from "@/module/auth/templates/request-magic-link-form";
import { routes } from "@/config/routes";
import { mockQueryClient } from "@/tests/utils/mock-react-query";

/**

* ---------- Mocks ----------
*
* We'll mock:
* * useAuthAPI to return a useRequestMagicLinkMutation with mutate + isPending
*/

const mutateMock = vi.fn();
let isPending = false;

vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useRequestMagicLinkMutation: {
			mutate: (...args: any[]) => mutateMock(...args),
			get isPending() {
				return isPending;
			},
		},
	}),
}));

const resetAll = () => {
	vi.clearAllMocks();
	isPending = false;
};

const getSubmitButton = () => screen.getByRole("button");
const getEmailInput = () => screen.getByLabelText(/email/i);

describe("RequestMagicLinkForm template", () => {
	let user: UserEvent;
	beforeEach(() => {
		user = userEvent.setup();
		resetAll();
	});

	it("renders header links, email input and submit button", () => {
		render(<RequestMagicLinkForm />);

		// header
		expect(screen.getByRole("heading", { name: /sign in/i })).toBeInTheDocument();

		expect(screen.getByRole("link", { name: /sign in with a password/i })).toHaveAttribute("href", routes.auth.signIn);
		expect(screen.getByRole("link", { name: /sign in with otp/i })).toHaveAttribute(
			"href",
			routes.auth.requestLoginOtp
		);

		// email input
		expect(getEmailInput()).toBeInTheDocument();

		expect(getSubmitButton()).toBeInTheDocument();
	});

	it("disables submit button when form is invalid and enables after valid email", async () => {
		render(<RequestMagicLinkForm />);

		const submitBtn = getSubmitButton();
		const emailInput = getEmailInput();

		// initially disabled because email empty
		expect(submitBtn).toBeDisabled();

		// type invalid email -> still invalid (zod schema expects proper email)
		await user.type(emailInput, "not-an-email");
		expect(submitBtn).toBeDisabled();

		// type a valid email -> should enable
		await user.clear(emailInput);
		await user.type(emailInput, "user@example.test");
		await waitFor(() => expect(submitBtn).not.toBeDisabled());
	});

	it("calls mutate with correct payload when submitting", async () => {
		render(<RequestMagicLinkForm />);

		await user.type(getEmailInput(), "user@x.test");

		await user.click(getSubmitButton());

		await waitFor(() => {
			expect(mutateMock).toHaveBeenCalledTimes(1);
			// mutate called with payload and options object
			expect(mutateMock).toHaveBeenCalledWith({ email: "user@x.test" }, expect.any(Object));
		});
	});

	it("shows loader and disables button when mutation is pending", async () => {
		// set the pending flag so hook reports pending
		isPending = true;
		render(<RequestMagicLinkForm />);

		await user.type(getEmailInput(), "user@x.test");

		const submitBtn = screen.getByRole("button");
		// click submit
		await user.click(submitBtn);

		// Because isPending is true, loader icon should be present
		expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();

		// Button should be disabled while pending
		expect(submitBtn).toBeDisabled();
	});

	it("onSuccess sets query data & defaults and shows success message", async () => {
		mutateMock.mockImplementation((_payload, { onSuccess }: any) => {
			onSuccess?.();
		});

		render(<RequestMagicLinkForm />);

		await user.type(getEmailInput(), "user@x.test");

		await user.click(getSubmitButton());

		await waitFor(() => {
			// It should set query data with the email
			expect(mockQueryClient.setQueryData).toHaveBeenCalledWith(["signInUserData"], { email: "user@x.test" });

			// It should set query defaults (we expect an object as second arg)
			expect(mockQueryClient.setQueryDefaults).toHaveBeenCalledWith(
				["signInUserData"],
				expect.objectContaining({ gcTime: expect.any(Number) })
			);

			// Success message rendered
			expect(screen.getByText(/email sent successfully/i)).toBeInTheDocument();
		});
	});

	it("handles EMAIL_NOT_FOUND by setting form error visible to user", async () => {
		// Simulate AxiosError-like object with messageCode EMAIL_NOT_FOUND
		const fakeError = {
			response: {
				data: {
					messageCode: "EMAIL_NOT_FOUND",
				},
			},
		};

		mutateMock.mockImplementation((_payload, { onError }: any) => {
			onError(fakeError);
		});

		render(<RequestMagicLinkForm />);

		await user.type(getEmailInput(), "notfound@x.test");

		await user.click(getSubmitButton());

		await waitFor(() => {
			// The component calls form.setError("email", { message: "Email not found" })
			expect(screen.getByText(/email not found/i)).toBeInTheDocument();
		});
	});
});
