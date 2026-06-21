import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  ConsentLedgerEntry,
  CounterTransaction,
  LanguageCode,
  Mandate,
  TxnTypeId,
} from "./types";
import { TXN_TYPES } from "./data";
import { daysFromNow, shortId } from "./utils";

interface CounterPilotState {
  transactions: CounterTransaction[];
  mandates: Mandate[];
  ledger: ConsentLedgerEntry[];
  /** The transaction currently driving the Mirror Engine screen. */
  activeTxnId: string | null;

  recordTransaction: (input: {
    type: TxnTypeId;
    amount: number;
    customerName: string;
    language: LanguageCode;
  }) => CounterTransaction;

  setActiveTxn: (id: string | null) => void;

  createMandate: (input: {
    sourceTxnId: string;
    customerName: string;
    type: TxnTypeId;
    cap: number;
    validityDays: number;
    recurring: boolean;
    language: LanguageCode;
  }) => Mandate;

  executeMandate: (id: string) => void;
  revokeMandate: (id: string) => void;
  expireDueMandates: () => void;

  reset: () => void;
}

function logEntry(
  mandateId: string,
  event: ConsentLedgerEntry["event"],
  detail: string
): ConsentLedgerEntry {
  return {
    id: shortId("LDG"),
    mandateId,
    event,
    detail,
    timestamp: Date.now(),
  };
}

export const useStore = create<CounterPilotState>()(
  persist(
    (set, get) => ({
      transactions: [],
      mandates: [],
      ledger: [],
      activeTxnId: null,

      recordTransaction: ({ type, amount, customerName, language }) => {
        const txn: CounterTransaction = {
          id: shortId("TXN"),
          type,
          amount,
          customerName,
          language,
          createdAt: Date.now(),
        };
        set((s) => ({
          transactions: [txn, ...s.transactions],
          activeTxnId: txn.id,
        }));
        return txn;
      },

      setActiveTxn: (id) => set({ activeTxnId: id }),

      createMandate: ({
        sourceTxnId,
        customerName,
        type,
        cap,
        validityDays,
        recurring,
        language,
      }) => {
        const mandate: Mandate = {
          id: shortId("MND"),
          sourceTxnId,
          customerName,
          type,
          cap,
          validityDays,
          recurring,
          language,
          status: "active",
          createdAt: Date.now(),
          expiresAt: daysFromNow(validityDays),
          authRef: shortId("UPI-RP"),
        };
        const label = TXN_TYPES[type].shortLabel;
        set((s) => ({
          mandates: [mandate, ...s.mandates],
          ledger: [
            logEntry(
              mandate.id,
              "created",
              `Mandate created at counter — ${label}, cap ₹${cap.toLocaleString(
                "en-IN"
              )}, valid ${validityDays} day(s)${
                recurring ? ", recurring" : ", single-use"
              }. Auth ${mandate.authRef}.`
            ),
            ...s.ledger,
          ],
        }));
        return mandate;
      },

      executeMandate: (id) => {
        const m = get().mandates.find((x) => x.id === id);
        if (!m || m.status !== "active") return;
        const amount = m.cap; // executes within the agreed cap
        const label = TXN_TYPES[m.type].shortLabel;
        set((s) => ({
          mandates: s.mandates.map((x) =>
            x.id === id
              ? {
                  ...x,
                  status: "executed",
                  executedAt: Date.now(),
                  executedAmount: amount,
                }
              : x
          ),
          ledger: [
            logEntry(
              id,
              "executed",
              `Mandate Engine autonomously executed ${label} on YONO for ₹${amount.toLocaleString(
                "en-IN"
              )} — within agreed cap, zero human key-presses.`
            ),
            ...s.ledger,
          ],
        }));
      },

      revokeMandate: (id) => {
        const m = get().mandates.find((x) => x.id === id);
        if (!m || (m.status !== "active" && m.status !== "executed")) return;
        set((s) => ({
          mandates: s.mandates.map((x) =>
            x.id === id ? { ...x, status: "revoked", revokedAt: Date.now() } : x
          ),
          ledger: [
            logEntry(
              id,
              "revoked",
              "Customer revoked mandate — honoured immediately (one-tap in YONO / SMS keyword)."
            ),
            ...s.ledger,
          ],
        }));
      },

      expireDueMandates: () => {
        const now = Date.now();
        const due = get().mandates.filter(
          (m) => m.status === "active" && m.expiresAt <= now
        );
        if (due.length === 0) return;
        set((s) => ({
          mandates: s.mandates.map((x) =>
            due.find((d) => d.id === x.id)
              ? { ...x, status: "expired" }
              : x
          ),
          ledger: [
            ...due.map((d) =>
              logEntry(
                d.id,
                "expired",
                "Mandate auto-expired at end of validity window — nothing persists silently."
              )
            ),
            ...s.ledger,
          ],
        }));
      },

      reset: () =>
        set({ transactions: [], mandates: [], ledger: [], activeTxnId: null }),
    }),
    {
      name: "counterpilot-store",
    }
  )
);
