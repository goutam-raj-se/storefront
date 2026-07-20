export const STEP_LABELS = ["Step 1: Your Name & Email", "Final Step: Secure Access for your portal"];

export const STEP_TITLES = ["Identity", "Account Setup"];

export const PATIENT_STEP_COUNT = 2;

// Indexed by zxcvbn score (0–4)
export const PASSWORD_STRENGTH_LEVELS: { label: string; barClass: string; textClass: string }[] = [
	{ label: "Very weak", barClass: "bg-red-500", textClass: "text-red-500" },
	{ label: "Weak", barClass: "bg-red-500", textClass: "text-red-500" },
	{ label: "Fair", barClass: "bg-amber-500", textClass: "text-amber-600" },
	{ label: "Strong", barClass: "bg-green-500", textClass: "text-green-600" },
	{ label: "Very strong", barClass: "bg-green-600", textClass: "text-green-700" },
];

export const PASSWORD_STRENGTH_SEGMENT_COUNT = 4;

export const PASSWORD_TOO_WEAK_MESSAGE = "This password is too easy to guess. Please choose a stronger password.";
