import "@/module/auth/__tests__/mocks/mock-auth-helpers";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { vi } from "vitest";

import VerifySignInOtpForm from "@/module/auth/templates/verify-signin-otp-form";
import { mockRouter } from "@/tests/utils/mock-next-navigation";
import { mockQueryClient } from "@/tests/utils/mock-react-query";

const mutateMock = vi.fn();
vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useLoginMutation: () => ({
			mutate: mutateMock,
			isPending: false,
		}),
	}),
}));

vi.mock("@/components/ui/input-otp", () => {
	return {
		InputOTP: ({ value, onChange, onKeyDown, "data-testid": tid }: any) => (
			<input
				data-testid={tid ?? "input-otp"}
				value={value}
				onChange={(e) => onChange(e.target.value)}
				onKeyDown={onKeyDown}
			/>
		),
		InputOTPGroup: ({ children }: any) => <div>{children}</div>,
		InputOTPSeparator: () => <span>-</span>,
		InputOTPSlot: () => <span />,
	};
});

describe("VerifySignInOtpForm template", () => {
	let user: UserEvent;

	beforeEach(() => {
		vi.clearAllMocks();
		user = userEvent.setup();
	});

	// 1. Missing user data
	it("shows error when no user data exists", () => {
		mockQueryClient.getQueryData.mockReturnValue(undefined);

		render(<VerifySignInOtpForm />);

		expect(screen.getByText(/user data not found/i)).toBeInTheDocument();
	});

	// 2. OTP less than 4 digits → incorrect & no mutate
	it("marks incorrect OTP when less than 4 digits and does NOT call mutate", async () => {
		mockQueryClient.getQueryData.mockReturnValue({ email: "test@x.com" });

		render(<VerifySignInOtpForm />);

		const input = screen.getByTestId("input-otp");
		const button = screen.getByRole("button", { name: "Sign In" });

		await user.type(input, "12");
		await user.click(button);

		expect(mutateMock).not.toHaveBeenCalled();
	});

	// 3. Valid OTP → calls mutate
	it("submits valid OTP and calls login mutate with correct payload", async () => {
		mockQueryClient.getQueryData.mockReturnValue({ email: "login@test.com" });

		render(<VerifySignInOtpForm />);

		const input = screen.getByTestId("input-otp");
		const button = screen.getByRole("button", { name: "Sign In" });

		await user.type(input, "1234");
		await user.click(button);

		await waitFor(() => {
			expect(mutateMock).toHaveBeenCalledTimes(1);
		});

		expect(mutateMock.mock.calls[0]?.[0]).toEqual({
			email: "login@test.com",
			otp: "1234",
			loginType: "otp",
		});
	});

	// 4. onSuccess → cookies + redirect
	it("handles success correctly (setCookies + redirect)", async () => {
		mockQueryClient.getQueryData.mockReturnValue({
			email: "success@test.com",
		});

		// Response returned to onSuccess
		const fakeResponse = {
			user: {
				roles: "admin",
				companyRef: "comp123",
				_id: "user123",
			},
		};

		render(<VerifySignInOtpForm />);

		await user.type(screen.getByTestId("input-otp"), "1234");
		await user.click(screen.getByRole("button", { name: "Sign In" }));

		const { onSuccess } = mutateMock.mock.calls[0]?.[1];

		// ❗ Important: wrap callbacks inside waitFor to avoid act warnings
		await waitFor(() => {
			onSuccess(fakeResponse);
		});

		await waitFor(() => {
			expect(mockRouter.replace).toHaveBeenCalled();
		});
	});

	// 5. onError → incorrect state shown
	it("shows incorrect state when login mutation fails", async () => {
		mockQueryClient.getQueryData.mockReturnValue({ email: "bad@test.com" });

		render(<VerifySignInOtpForm />);

		await user.type(screen.getByTestId("input-otp"), "1234");
		await user.click(screen.getByRole("button", { name: "Sign In" }));

		const { onError } = mutateMock.mock.calls[0]?.[1];

		// ❗ Wrap state-changing callback
		await waitFor(() => {
			onError();
		});

		expect(await screen.findByText(/incorrect otp/i)).toBeInTheDocument();
	});
});
