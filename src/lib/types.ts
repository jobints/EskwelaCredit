export type LoanStatus = "draft" | "open" | "funded" | "repaying" | "paid";

export interface LoanRequest {
  id: string;
  studentName: string;
  school: string;
  courseOrGrade: string;
  purpose: string;
  requestedAmount: string;
  dueDate: string;
  repaymentPlan: string;
  studentWallet: string;
  proofUrl: string;
  description: string;
  status: LoanStatus;
  createdAt: string;
}

export interface FundingPayment {
  id: string;
  sponsorPublicKey: string;
  studentPublicKey: string;
  amount: string;
  asset: string;
  transactionHash: string;
  createdAt: string;
}

export interface RepaymentPayment {
  id: string;
  studentPublicKey: string;
  sponsorPublicKey: string;
  amount: string;
  asset: string;
  transactionHash: string;
  createdAt: string;
  memo?: string;
}

export interface WalletState {
  publicKey: string;
  balance: string;
  isConnected: boolean;
  isConnecting: boolean;
  error: string;
}

export interface TransactionResult {
  hash: string;
  kind: "funding" | "repayment";
  amount: string;
  destination: string;
  createdAt: string;
}

export interface Sponsor {
  id: string;
  publicKey: string;
  label: string;
  createdAt: string;
}
