"use client";

import { useEffect, useState } from "react";
import { signTransactionXdr } from "@/lib/freighter";
import { createPaymentTransaction, submitSignedTransaction } from "@/lib/stellar";
import { getLoanRequest, saveManualSponsor } from "@/lib/storage";
import type { LoanRequest, TransactionResult as TransactionResultType } from "@/lib/types";
import BalanceCard from "./BalanceCard";
import TransactionResult from "./TransactionResult";
import WalletConnect from "./WalletConnect";

export default function FundingForm() {
  const [loan, setLoan] = useState<LoanRequest | null>(null);
  const [sponsorPublicKey, setSponsorPublicKey] = useState("");
  const [amount, setAmount] = useState("50");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<TransactionResultType | null>(null);

  useEffect(() => {
    setLoan(getLoanRequest());
  }, []);

  async function fund(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!loan) return;
    setError("");
    setResult(null);
    try {
      setStatus("Building transaction...");
      const xdr = await createPaymentTransaction({
        sourcePublicKey: sponsorPublicKey,
        destinationPublicKey: loan.studentWallet,
        amount,
        memoText: "EskwelaCredit funding"
      });
      setStatus("Waiting for Freighter signature...");
      const signedXdr = await signTransactionXdr(xdr);
      setStatus("Submitting to Horizon testnet...");
      const hash = await submitSignedTransaction(signedXdr);
      saveManualSponsor({
        id: crypto.randomUUID(),
        publicKey: sponsorPublicKey,
        label: "Sponsor",
        createdAt: new Date().toISOString()
      });
      setResult({
        hash,
        kind: "funding",
        amount,
        destination: loan.studentWallet,
        createdAt: new Date().toISOString()
      });
      setStatus("");
    } catch (reason) {
      setStatus("");
      setError(reason instanceof Error ? reason.message : "Funding failed.");
    }
  }

  if (!loan) {
    return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">Create a loan request before sponsors fund it.</div>;
  }

  return (
    <div className="grid gap-5">
      <WalletConnect label="Connect sponsor Freighter" onConnect={setSponsorPublicKey} />
      <BalanceCard publicKey={sponsorPublicKey} />
      <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm" onSubmit={fund}>
        <div>
          <p className="text-sm font-black uppercase text-slate-500">Student wallet</p>
          <p className="mt-1 break-all font-mono text-xs text-slate-900">{loan.studentWallet}</p>
        </div>
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Funding amount (XLM)
          <input
            className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3"
            min="0.0000001"
            onChange={(event) => setAmount(event.target.value)}
            required
            step="0.0000001"
            type="number"
            value={amount}
          />
        </label>
        <button
          className="focus-ring rounded-md bg-emerald-700 px-5 py-3 font-black text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={!sponsorPublicKey || Boolean(status)}
          type="submit"
        >
          {status || "Fund loan with testnet XLM"}
        </button>
        {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}
      </form>
      <TransactionResult result={result} />
    </div>
  );
}
