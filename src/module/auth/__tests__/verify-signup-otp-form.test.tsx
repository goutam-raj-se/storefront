import { routes } from "@/config/routes";
import VerifySignupOtpForm from "@/module/auth/templates/verify-signup-otp-form";
import { mockRouter } from "@/tests/utils/mock-next-navigation";
import { renderWithProviders } from "@/tests/utils/mock-providers";
import { mockQueryClient } from "@/tests/utils/mock-react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { vi } from "vitest";
import { OTP_PURPOSE } from "@/module/auth/types";

const mutateMock = vi.fn();

vi.mock("@/module/auth/hooks/useAuth", () => ({
	useAuthAPI: () => ({
		useVerifyOtpMutation: () => ({
			mutate: mutateMock,
			isPending: false,
		}),
	}),
}));

vi.mock("@/components/ui/input-otp", () => {
	return {
		InputOTP: ({ value, onChange, onKeyDown }: any) => (
			<input data-testid={"input-otp"} value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />
		),
		InputOTPGroup: ({ children }: any) => <div>{children}</div>,
		InputOTPSeparator: () => <span>-</span>,
		InputOTPSlot: () => <span></span>,
	};
});

const renderUI = () => {
	mockQueryClient.getQueryData.mockReturnValue({ email: "user@test.com" });
	return renderWithProviders(<VerifySignupOtpForm />);
};

describe("VerifySignupOtpForm template", () => {
	let user: UserEvent;

	beforeEach(() => {
		vi.clearAllMocks();
		user = userEvent.setup();
	});

	it("renders error message when user data is missing", () => {
		mockQueryClient.getQueryData.mockReturnValue(undefined);

		render(<VerifySignupOtpForm />);

		expect(screen.getByText(/User data not found/i)).toBeInTheDocument();
	});

	it("shows correct OtpForm UI", () => {
		renderUI();

		expect(screen.getByRole("heading", { name: /verify email/i, level: 1 })).toBeInTheDocument();

		expect(screen.getByText("user@test.com.")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Verify Email" })).toBeInTheDocument();
	});

	it("submits OTP → calls mutate → success → navigates", async () => {
		renderUI();

		const input = screen.getByTestId("input-otp");
		const button = screen.getByRole("button", { name: "Verify Email" });

		await user.type(input, "1234");
		await user.click(button);

		expect(mutateMock).toHaveBeenCalledTimes(1);

		expect(mutateMock.mock.calls[0]?.[0]).toEqual({
			identifier: "user@test.com",
			otp: "1234",
			purpose: OTP_PURPOSE.SIGNUP,
		});

		const { onSuccess } = mutateMock.mock.calls[0]?.[1];

		await waitFor(() => {
			onSuccess();
		});

		await waitFor(() => {
			expect(mockRouter.push).toHaveBeenCalledWith(routes.auth.setPassword);
		});
	});

	it("shows incorrect OTP message when mutation fails", async () => {
		renderUI();

		const input = screen.getByTestId("input-otp");
		const button = screen.getByRole("button", { name: "Verify Email" });

		await user.type(input, "1234");
		await user.click(button);

		const { onError } = mutateMock.mock.calls[0]?.[1];

		await waitFor(() => {
			onError();
		});

		// Real OtpForm renders this text
		expect(await screen.findByText(/incorrect otp/i)).toBeInTheDocument();
	});

	it("clears incorrect state when user edits OTP", async () => {
		renderUI();

		const input = screen.getByTestId("input-otp");
		const button = screen.getByRole("button", { name: "Verify Email" });

		// Step 1: cause failure
		await user.type(input, "1234");
		await user.click(button);

		const { onError } = mutateMock.mock.calls[0]?.[1];
		await waitFor(() => onError());

		expect(await screen.findByText(/incorrect otp/i)).toBeInTheDocument();

		// Step 2: type new digit → should clear incorrect message
		await user.clear(input);
		await user.type(input, "9");

		await waitFor(() => expect(screen.queryByText(/incorrect otp/i)).not.toBeInTheDocument());
	});
});
