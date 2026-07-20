export const mockAuthHelpers = {
	getRedirectionRoute: vi.fn(),
};

vi.mock("@/module/auth/utils/helpers", () => mockAuthHelpers);
