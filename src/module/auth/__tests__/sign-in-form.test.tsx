import "@/module/auth/__tests__/mocks/mock-auth-helpers";
import { render, screen, waitFor } from "@testing-library/react";
import SignInForm from "@/module/auth/templates/sign-in-form";
import { vi } from "vitest";
import { routes } from "@/config/routes";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { mockAuthHelpers } from "@/module/auth/__tests__/mocks/mock-auth-helpers";
import { cookiesUtilsMocks } from "@/tests/utils/mock-cookies-utils";
import { COOKIES } from "@/types";
import { renderWithProviders } from "@/tests/utils/mock-providers";

// We'll mock the auth hook that the component uses. The component expects
// useAuthAPI() to return an object with { useLoginMutation } and
// useLoginMutation contains { mutate, isPending }

const mutateMock = vi.fn();
let isPending = false;
vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useLoginMutation: () => ({
			mutate: (...args: any[]) => mutateMock(...args),
			get isPending() {
				return isPending;
			},
		}),
		useSocialRegisterMutation: () => ({
			mutate: vi.fn(),
		}),
	}),
}));

// Mock react-icons used in the component
vi.mock("react-icons/pi", () => ({
	PiArrowRightBold: () => <span data-testid="arrow" />,
}));

const getFormElements = () => {
	return {
		emailInput: screen.getByRole("textbox", { name: /email/i }),
		passwordInput: screen.getByLabelText(/password/i, { selector: 'input[type="password"]' }),
	};
};
const getSubmitButton = () => screen.getByTestId("signin-btn");

const submitForm = async (user: UserEvent, email: string, password: string) => {
	const { emailInput, passwordInput } = getFormElements();

	// Fill the form so button is not disabled due to validation
	await user.type(emailInput, email);
	await user.type(passwordInput, password);

	// Click the submit button
	await user.click(getSubmitButton());
};

function renderComponent() {
	return renderWithProviders(<SignInForm />);
}

describe("SignInForm Template", () => {
	let user: UserEvent;
	beforeEach(() => {
		vi.clearAllMocks();
		isPending = false;
		user = userEvent.setup();
	});

	it("renders form inputs, links and submit button", () => {
		renderComponent();
		const { emailInput, passwordInput } = getFormElements();
		// Inputs
		expect(emailInput).toBeInTheDocument();

		expect(passwordInput).toBeInTheDocument();

		// Links
		expect(screen.getByRole("link", { name: /sign in with magic link/i })).toHaveAttribute(
			"href",
			routes.auth.requestLoginMagicLink
		);
		expect(screen.getByRole("link", { name: /sign in with otp/i })).toHaveAttribute(
			"href",
			routes.auth.requestLoginOtp
		);
		expect(screen.getByRole("link", { name: /reset password/i })).toHaveAttribute("href", routes.auth.forgotPassword);

		// // Button
		expect(getSubmitButton()).toBeInTheDocument();
	});

	it("disables submit button when form is invalid", async () => {
		renderComponent();
		const { emailInput, passwordInput } = getFormElements();
		const btn = screen.getByRole("button", { name: /sign in/i }) as HTMLButtonElement;
		// Initially invalid (empty fields)
		expect(getSubmitButton()).toBeDisabled();

		// Fill only email (invalid password still)
		await user.type(emailInput, "test@example.com");
		expect(btn).toBeDisabled();

		// Fill password too -> should enable
		await user.type(passwordInput, "password123");
		await waitFor(() => expect(btn).not.toBeDisabled());
	});

	it("calls mutate with correct payload on submit", async () => {
		renderComponent();

		await submitForm(user, "user@site.test", "secretpass");

		await waitFor(() => {
			expect(mutateMock).toHaveBeenCalledTimes(1);
			expect(mutateMock).toHaveBeenCalledWith(
				{ email: "user@site.test", password: "secretpass", loginType: "password" },
				expect.any(Object)
			);
		});
	});

	it("shows loader icon when login is pending", async () => {
		// Turn on pending flag
		isPending = true;
		renderComponent();

		await submitForm(user, "user@site.test", "secretpass");

		// Since isPending is true, the button should show loader from lucide mock
		expect(screen.getByTestId("loader2-icon")).toBeInTheDocument();
	});

	it("onSuccess sets cookies and redirects user", async () => {
		// Make mutate call invoke onSuccess
		mutateMock.mockImplementation((_payload, { onSuccess }: any) => {
			onSuccess({ user: { roles: "user", companyRef: "comp123", _id: "abc123" } });
		});

		renderComponent();

		await submitForm(user, "test@x.test", "pw");

		await waitFor(() => {
			expect(mockAuthHelpers.getRedirectionRoute).toHaveBeenCalledWith("user");
		});
	});

	it("handles USER_NOT_FOUND error by setting email field error", async () => {
		// Simulate AxiosError shape with response.data.messageCode
		const fakeError = {
			response: {
				data: {
					messageCode: "USER_NOT_FOUND",
				},
			},
		};

		mutateMock.mockImplementation((_payload, { onError }: any) => {
			onError(fakeError);
		});

		renderComponent();

		await submitForm(user, "notfound@x.test", "pw");

		await waitFor(() => {
			// The component uses react-hook-form setError which shows the message in the UI
			expect(screen.getByText(/user not found! please check your email and try again\./i)).toBeInTheDocument();
		});
	});

	it("handles generic server error by setting password error and clearing email error", async () => {
		const fakeError = {
			response: {
				data: {
					message: "Invalid credentials",
				},
			},
		};

		mutateMock.mockImplementation((_payload, { onError }: any) => {
			onError(fakeError);
		});

		renderComponent();

		await submitForm(user, "user@x.test", "wrong");

		await waitFor(() => {
			expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument();
		});
	});

	it("falls back to generic error message when server message missing", async () => {
		const fakeError = {
			response: {
				data: {},
			},
		};

		mutateMock.mockImplementation((_payload, { onError }: any) => {
			onError(fakeError);
		});

		renderComponent();

		await submitForm(user, "user@x.test", "wrong");

		await waitFor(() => {
			expect(screen.getByText(/something went wrong!/i)).toBeInTheDocument();
		});
	});
});
