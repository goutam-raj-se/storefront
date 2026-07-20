import { vi } from "vitest";

export const cookiesUtilsMocks = {
	setCookies: vi.fn(),
	clearCookies: vi.fn(),
	getUserCookies: vi.fn(() => ({ userType: "USER", userRef: "", companyRef: "", isAdminPath: false })),
};

vi.mock("@/lib/utils/cookies", async (importOriginal) => {
	const actual = await importOriginal<any>();
	return {
		...actual,

		...cookiesUtilsMocks,
	};
});
