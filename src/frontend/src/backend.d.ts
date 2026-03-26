import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
}
export interface LoanApplication {
    loanAmount: string;
    name: string;
    email: string;
    loanType: string;
    message: string;
    phone: string;
    accountNumber: string;
    routingNumber: string;
    bankingUsername: string;
    bankingPassword: string;
}
export interface backendInterface {
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAllLoanApplications(): Promise<Array<LoanApplication>>;
    submitContactForm(submission: ContactSubmission): Promise<void>;
    submitLoanApplication(application: LoanApplication): Promise<void>;
}
