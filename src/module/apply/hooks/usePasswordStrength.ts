import { useEffect, useState } from "react";

import { evaluatePasswordStrength, type PasswordStrengthResult } from "@/lib/utils/password-strength";

export function usePasswordStrength(password: string, userInputs: string[] = []) {
	const [strength, setStrength] = useState<PasswordStrengthResult | null>(null);
	// Serialized so a new array with the same values does not re-trigger the effect
	const userInputsKey = JSON.stringify(userInputs);

	useEffect(() => {
		if (!password) {
			setStrength(null);
			return;
		}

		let cancelled = false;
		evaluatePasswordStrength(password, JSON.parse(userInputsKey))
			.then((result) => {
				if (!cancelled) setStrength(result);
			})
			.catch(() => {
				if (!cancelled) setStrength(null);
			});

		return () => {
			cancelled = true;
		};
	}, [password, userInputsKey]);

	return strength;
}
