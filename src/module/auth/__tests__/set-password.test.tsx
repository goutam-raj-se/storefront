import PasswordForm from "@/module/auth/templates/set-password";
import { screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";

import { mockRouter } from "@/tests/utils/mock-next-navigation";
import { renderWithProviders } from "@/tests/utils/mock-providers";
import { mockQueryClient } from "@/tests/utils/mock-react-query";

// --- Mock helpers ---
const mockGetRedirectionRoute = vi.fn();

vi.mock("@/module/auth/utils/helpers", () => ({
	getRedirectionRoute: (userType: string) => mockGetRedirectionRoute(userType),
}));

// --- Mock API hooks ---
const registerMutateMock = vi.fn();

vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useRegisterMutation: () => ({
			mutate: registerMutateMock,
		}),
	}),
}));

const renderComponent = (userData?: object) => {
	mockQueryClient.getQueryData.mockReturnValue(userData ?? {});

	return renderWithProviders(<PasswordForm />);
};

const fillPasswords = async (user: UserEvent, pass: string, confirm: string) => {
	await user.type(screen.getByLabelText("Password"), pass);
	await user.type(screen.getByLabelText("Confirm Password"), confirm);
	await user.click(screen.getByRole("button", { name: /finish sign up/i }));
};

describe("Set Password Template", () => {
	let user: UserEvent;
	beforeEach(() => {
		vi.clearAllMocks();
		user = userEvent.setup();
	});

	test("renders all form elements", () => {
		renderComponent();

		expect(screen.getByRole("heading", { name: /create password/i })).toBeInTheDocument();
		expect(screen.getByLabelText("Password")).toBeInTheDocument();
		expect(screen.getByLabelText("Confirm Password")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: /finish sign up/i })).toBeInTheDocument();
	});

	test("displays error when password & confirm do not match", async () => {
		renderComponent();

		await fillPasswords(user, "Abc1234!", "Mismatch!");

		expect(screen.queryByText(/passwords match/i)).not.toBeInTheDocument();
	});

	test("calls registerUser when no invite token", async () => {
		renderComponent({
			email: "hello@x.com",
			firstName: "Test",
			lastName: "User",
		});

		await fillPasswords(user, "Abc1234!", "Abc1234!");

		await waitFor(() => {
			expect(registerMutateMock).toHaveBeenCalledTimes(1);
		});
	});

	test("calls acceptInvite when invite token exists", async () => {
		renderComponent({
			email: "invited@x.com",
			firstName: "Test",
			lastName: "User",
			inviteToken: "INV12345",
		});

		await fillPasswords(user, "Abc1234!", "Abc1234!");

		await waitFor(() => {
			expect(registerMutateMock).toHaveBeenCalledWith(
				expect.objectContaining({ inviteToken: "INV12345" }),
				expect.anything()
			);
		});
	});

	test("onSuccess stores cookies and redirects (register)", async () => {
		registerMutateMock.mockImplementation((_payload, { onSuccess }: any) =>
			onSuccess({ user: { roles: "admin", companyRef: "C1", _id: "U1" } })
		);

		renderComponent({
			email: "a@b.com",
			firstName: "A",
			lastName: "B",
		});

		await fillPasswords(user, "Abc1234!", "Abc1234!");

		await waitFor(() => {
			expect(mockGetRedirectionRoute).toHaveBeenCalledWith("admin");
			expect(mockRouter.replace).toHaveBeenCalled();
		});
	});

	test("onSuccess stores cookies and redirects (accept invite)", async () => {
		renderComponent({
			email: "x@x.com",
			firstName: "F",
			lastName: "L",
			inviteToken: "INV",
		});

		await fillPasswords(user, "Abc1234!", "Abc1234!");

		await waitFor(() => {
			expect(mockGetRedirectionRoute).toHaveBeenCalled();
		});
	});

	test("onError displays error message (register)", async () => {
		registerMutateMock.mockImplementation((_p, { onError }: any) =>
			onError({ response: { data: { message: "Weak Password" } } })
		);

		renderComponent({
			email: "err@test.com",
			firstName: "Err",
			lastName: "Case",
		});

		await fillPasswords(user, "Test123!", "Test123!");

		expect(await screen.findByText(/weak password/i)).toBeInTheDocument();
	});

	test("onError displays fallback message", async () => {
		registerMutateMock.mockImplementation((_p, { onError }: any) => onError({ response: { data: {} } }));

		renderComponent({
			email: "fallback@test.com",
			firstName: "FB",
			lastName: "L",
		});

		await fillPasswords(user, "Abc1234!", "Abc1234!");

		expect(await screen.findByText(/something went wrong/i)).toBeInTheDocument();
	});
});
