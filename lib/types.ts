// Core domain types for CounterPilot.

export type TxnTypeId =
  | "bill_payment"
  | "fd_renewal"
  | "emi_payment"
  | "balance_enquiry";

export interface TxnType {
  id: TxnTypeId;
  label: string;
  shortLabel: string;
  /** Whether this type is eligible for a mandate (allowlist). */
  mandatable: boolean;
  /** Typical counter time, in seconds, for the worked example. */
  counterSeconds: number;
  /** Typical YONO time, in seconds, for the worked example. */
  yonoSeconds: number;
  /** Average branch servicing cost in INR (from business case). */
  branchCost: number;
  /** YONO servicing cost in INR. */
  yonoCost: number;
  /** Max mandate validity in days for this category. */
  maxValidityDays: number;
  icon: string; // lucide icon name
}

export interface CounterTransaction {
  id: string;
  type: TxnTypeId;
  /** Masked amount string shown on the customer screen, e.g. "₹5,000". */
  amount: number;
  /** Customer display name (demo only). */
  customerName: string;
  /** Preferred language for vernacular recall. */
  language: LanguageCode;
  createdAt: number;
}

export type LanguageCode =
  | "en"
  | "hi"
  | "ta"
  | "te"
  | "bn"
  | "mr"
  | "kn";

export interface Language {
  code: LanguageCode;
  label: string;
  native: string;
}

export type MandateStatus = "active" | "executed" | "revoked" | "expired";

export interface ConsentLedgerEntry {
  id: string;
  mandateId: string;
  event: "created" | "executed" | "revoked" | "expired";
  detail: string;
  timestamp: number;
}

export interface Mandate {
  id: string;
  /** Reference to the originating counter transaction. */
  sourceTxnId: string;
  customerName: string;
  type: TxnTypeId;
  /** Spending cap in INR. */
  cap: number;
  /** Validity window in days. */
  validityDays: number;
  /** Single-use vs recurring. */
  recurring: boolean;
  language: LanguageCode;
  status: MandateStatus;
  createdAt: number;
  /** Epoch ms when the mandate expires. */
  expiresAt: number;
  /** Set when autonomously executed by the Mandate Engine. */
  executedAt?: number;
  /** Amount actually executed (within cap). */
  executedAmount?: number;
  /** Set when revoked. */
  revokedAt?: number;
  /** UPI mandate-class authorization reference (ReservePay/SBMD-equivalent). */
  authRef: string;
}
