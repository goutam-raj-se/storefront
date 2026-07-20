export enum PatientStep {
	Identity = 1,
	AccountSetup = 2,
}

export enum StepStatus {
	Completed = "completed",
	Current = "current",
	Pending = "pending",
}

export interface PatientIdentityData {
	firstName: string;
	lastName: string;
	email: string;
}

export interface PatientAccountData {
	password: string;
	confirmPassword: string;
}
