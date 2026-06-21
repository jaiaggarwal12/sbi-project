import type { Language, TxnType, TxnTypeId } from "./types";

export const TXN_TYPES: Record<TxnTypeId, TxnType> = {
  bill_payment: {
    id: "bill_payment",
    label: "Utility / Bill Payment",
    shortLabel: "Bill Payment",
    mandatable: true,
    counterSeconds: 180,
    yonoSeconds: 8,
    branchCost: 80,
    yonoCost: 4,
    maxValidityDays: 90,
    icon: "Receipt",
  },
  fd_renewal: {
    id: "fd_renewal",
    label: "Fixed Deposit Renewal",
    shortLabel: "FD Renewal",
    mandatable: true,
    counterSeconds: 210,
    yonoSeconds: 9,
    branchCost: 210,
    yonoCost: 4,
    maxValidityDays: 90,
    icon: "Landmark",
  },
  emi_payment: {
    id: "emi_payment",
    label: "Loan EMI Payment",
    shortLabel: "EMI Payment",
    mandatable: true,
    counterSeconds: 165,
    yonoSeconds: 7,
    branchCost: 115,
    yonoCost: 4,
    maxValidityDays: 90,
    icon: "CreditCard",
  },
  balance_enquiry: {
    id: "balance_enquiry",
    label: "Balance / Passbook Enquiry",
    shortLabel: "Balance Enquiry",
    mandatable: false,
    counterSeconds: 90,
    yonoSeconds: 3,
    branchCost: 45,
    yonoCost: 2,
    maxValidityDays: 0,
    icon: "BookOpen",
  },
};

export const TXN_LIST: TxnType[] = Object.values(TXN_TYPES);

export const MANDATABLE_TYPES: TxnType[] = TXN_LIST.filter((t) => t.mandatable);

export const LANGUAGES: Language[] = [
  { code: "en", label: "English", native: "English" },
  { code: "hi", label: "Hindi", native: "हिन्दी" },
  { code: "ta", label: "Tamil", native: "தமிழ்" },
  { code: "te", label: "Telugu", native: "తెలుగు" },
  { code: "bn", label: "Bengali", native: "বাংলা" },
  { code: "mr", label: "Marathi", native: "मराठी" },
  { code: "kn", label: "Kannada", native: "ಕನ್ನಡ" },
];

// Business-case figures (conservative case) used on the pitch / dashboard.
export const BUSINESS_CASE = {
  eligibleTxnsPerMonth: 52_000_000,
  year1Branches: 8_000,
  mirrorShownPerMonth: 9_000_000,
  mandateConversionRate: 0.12,
  mandatesCreatedPerMonth: 1_080_000,
  selfExecuteRate: 0.7,
  convertedTxnsPerMonth: 756_000,
  avgBranchSaving: 100,
  annualSavingCroreLow: 70,
  annualSavingCroreHigh: 90,
};
