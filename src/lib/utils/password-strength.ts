import type { ZxcvbnFactory } from "@zxcvbn-ts/core";

// WorkOS validates passwords with zxcvbn and rejects anything below this score,
// so the same threshold is enforced client-side before submitting.
export const MIN_PASSWORD_STRENGTH_SCORE = 3;

export interface PasswordStrengthResult {
	score: number;
	isStrong: boolean;
	warning: string | null;
	suggestions: string[];
}

let factoryPromise: Promise<ZxcvbnFactory> | null = null;

// The zxcvbn dictionaries are several hundred KB, so they are imported
// dynamically and only when a password field actually needs them.
function loadPasswordStrengthChecker(): Promise<ZxcvbnFactory> {
	if (!factoryPromise) {
		factoryPromise = Promise.all([
			import("@zxcvbn-ts/core"),
			import("@zxcvbn-ts/language-common"),
			import("@zxcvbn-ts/language-en"),
		]).then(
			([core, commonLanguage, englishLanguage]) =>
				new core.ZxcvbnFactory({
					dictionary: { ...commonLanguage.dictionary, ...englishLanguage.dictionary },
					graphs: commonLanguage.adjacencyGraphs,
					translations: englishLanguage.translations,
				})
		);
		factoryPromise.catch(() => {
			factoryPromise = null;
		});
	}
	return factoryPromise;
}

export async function evaluatePasswordStrength(
	password: string,
	userInputs: string[] = []
): Promise<PasswordStrengthResult> {
	const checker = await loadPasswordStrengthChecker();
	const result = checker.check(
		password,
		userInputs.filter((input) => input.length > 0)
	);

	return {
		score: result.score,
		isStrong: result.score >= MIN_PASSWORD_STRENGTH_SCORE,
		warning: result.feedback.warning || null,
		suggestions: result.feedback.suggestions ?? [],
	};
}
