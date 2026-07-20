import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { vi } from "vitest";

import OtpForm from "@/module/auth/components/otp-form";

// Mock the input-otp UI primitives used by the component to a simple controlled input.
// The real implementation uses multiple slots; for unit testing OtpForm's behavior
// it's enough to simulate a single input that accepts digits and calls onChange/onKeyDown.
vi.mock("@/components/ui/input-otp", () => {
	// We export the same component names the real module uses.
	const React = require("react");
	return {
		InputOTP: ({ value, onChange, onKeyDown, id, "data-testid": dataTestId }: any) => {
			// Render a simple input to allow fireEvent/userEvent to type/change value.
			return (
				<input
					data-testid={dataTestId ?? "input-otp"}
					id={id}
					value={value ?? ""}
					onChange={(e) => onChange?.(e.target.value)}
					onKeyDown={onKeyDown}
					aria-label="otp-input"
				/>
			);
		},
		// Not used in our mocked InputOTP but export placeholders for imports
		InputOTPGroup: ({ children }: any) => <div data-testid="input-otp-group">{children}</div>,
		InputOTPSeparator: () => <span data-testid="input-otp-sep">-</span>,
		InputOTPSlot: ({ index }: any) => <span data-testid={`slot-${index}`}>{index}</span>,
	};
});

describe("OtpForm component", () => {
	const defaultProps = {
		email: "user@example.test",
		title: "Verify Email",
		description: "We've sent you an email with an OTP on",
		submitButtonText: "Verify Email",
		otpLength: 4,
		onSubmit: vi.fn(),
		setIsIncorrectOtp: vi.fn(),
		isIncorrectOtp: false,
		isCorrectOtp: false,
		isLoading: false,
	};
	let user: UserEvent;

	beforeEach(() => {
		vi.clearAllMocks();
		user = userEvent.setup();
	});

	it("renders title, description and email", () => {
		render(<OtpForm {...defaultProps} />);
		expect(screen.getByRole("heading", { name: defaultProps.title })).toBeInTheDocument();
		expect(screen.getByText(/we've sent you an email with an otp on/i)).toBeInTheDocument();
		expect(screen.getByText(`${defaultProps.email}.`)).toBeInTheDocument();
	});

	it("submit button disabled until otp length is reached", async () => {
		render(<OtpForm {...defaultProps} />);
		const btn = screen.getByRole("button", { name: defaultProps.submitButtonText }) as HTMLButtonElement;

		// initially disabled because otp empty
		expect(btn).toBeDisabled();

		// type shorter than otpLength -> still disabled
		const input = screen.getByTestId("input-otp");
		await user.type(input, "12");
		expect(btn).toBeDisabled();

		// type until length equals otpLength -> enabled
		await user.clear(input);
		await user.type(input, "1234");
		await waitFor(() => expect(btn).not.toBeDisabled());
	});

	it("calls onSubmit with form value on button submit", async () => {
		const onSubmit = vi.fn();
		render(<OtpForm {...defaultProps} onSubmit={onSubmit} />);
		const input = screen.getByTestId("input-otp");

		// enter otp of required length
		await user.type(input, "9876");

		// click submit
		const btn = screen.getByRole("button", { name: defaultProps.submitButtonText });
		await user.click(btn);

		await waitFor(() => {
			expect(onSubmit).toHaveBeenCalledTimes(1);
			// onSubmit receives an object typed as OtpFormData { otp: string }
			expect(onSubmit).toHaveBeenCalledWith({ otp: "9876" }, expect.anything());
		});
	});

	it("submits when Enter pressed and otp length equals otpLength", async () => {
		const onSubmit = vi.fn();

		render(<OtpForm {...defaultProps} onSubmit={onSubmit} />);
		const input = screen.getByTestId("input-otp");

		await user.type(input, "1234");

		await waitFor(() => {
			expect(input).toHaveValue("1234");
			expect(onSubmit).not.toHaveBeenCalled();
		});

		user.keyboard("{Enter}");

		await waitFor(() => {
			expect(onSubmit).toHaveBeenCalledTimes(1);
		});
	});

	it("shows error message when isIncorrectOtp prop is true", async () => {
		// When isIncorrectOtp is true component sets a form error message via useEffect
		render(<OtpForm {...defaultProps} isIncorrectOtp={true} />);

		// The FieldError uses the message "Incorrect OTP. Please try again"
		expect(await screen.findByText(/incorrect otp\. please try again/i)).toBeInTheDocument();
	});

	it("shows success message and icon when isCorrectOtp is true", async () => {
		render(<OtpForm {...defaultProps} isCorrectOtp={true} />);

		// The success banner "OTP verified!" and mocked CheckCircle should be visible
		expect(screen.getByText(/otp verified!/i)).toBeInTheDocument();
		expect(screen.getByTestId("check-circle")).toBeInTheDocument();
	});

	it("clears incorrect state (calls setIsIncorrectOtp) when input changes after incorrect", async () => {
		const setIsIncorrectOtp = vi.fn();
		render(<OtpForm {...defaultProps} isIncorrectOtp={true} setIsIncorrectOtp={setIsIncorrectOtp} />);

		const input = screen.getByTestId("input-otp");
		// User types something -> component's handleOtpChange should call setIsIncorrectOtp(false)
		await user.type(input, "2");

		// setIsIncorrectOtp should be invoked by the component's handler during onChange
		expect(setIsIncorrectOtp).toHaveBeenCalledWith(false);
	});

	it("does not allow submit when otp length is not equal to otpLength even if input value present", async () => {
		const onSubmit = vi.fn();
		render(<OtpForm {...defaultProps} onSubmit={onSubmit} />);
		const input = screen.getByTestId("input-otp") as HTMLInputElement;

		// type too-short otp and press Enter
		await user.type(input, "12");
		fireEvent.keyDown(input, { key: "Enter", code: "Enter", charCode: 13 });

		await waitFor(() => {
			expect(onSubmit).not.toHaveBeenCalled();
		});

		// Click submit button should also be disabled
		const btn = screen.getByRole("button", { name: defaultProps.submitButtonText }) as HTMLButtonElement;
		expect(btn).toBeDisabled();
	});
});
