"use client";

import { useEffect, useMemo, useState } from "react";
import { signTransactionXdr } from "@/lib/freighter";
import { createPaymentTransaction, getFundingPaymentsForStudent, submitSignedTransaction } from "@/lib/stellar";
import { getLoanRequest, getManualSponsors, saveManualSponsor } from "@/lib/storage";
import type { FundingPayment, LoanRequest, TransactionResult as TransactionResultType } from "@/lib/types";
import BalanceCard from "./BalanceCard";
import TransactionResult from "./TransactionResult";
import WalletConnect from "./WalletConnect";

export default function RepaymentForm() {
  const [loan, setLoan] = useState<LoanRequest | null>(null);
  const [studentPublicKey, setStudentPublicKey] = useState("");
  const [fundings, setFundings] = useState<FundingPayment[]>([]);
  const [sponsorPublicKey, setSponsorPublicKey] = useState("");
  const [amount, setAmount] = useState("25");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [result, setResult] = useState<TransactionResultType | null>(null);

  useEffect(() => {
    const stored = getLoanRequest();
    setLoan(stored);
    if (!stored) return;
    getFundingPaymentsForStudent(stored.studentWallet)
      .then(setFundings)
      .catch(() => setFundings([]));
  }, []);

  const sponsorOptions = useMemo(() => {
    const manual = getManualSponsors().map((sponsor) => sponsor.publicKey);
    return Array.from(new Set([...fundings.map((funding) => funding.sponsorPublicKey), ...manual]));
  }, [fundings]);

  useEffect(() => {
    if (!sponsorPublicKey && sponsorOptions[0]) setSponsorPublicKey(sponsorOptions[0]);
  }, [sponsorOptions, sponsorPublicKey]);

  async function repay(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setResult(null);
    try {
      setStatus("Building repayment transaction...");
      const xdr = await createPaymentTransaction({
        sourcePublicKey: studentPublicKey,
        destinationPublicKey: sponsorPublicKey,
        amount,
        memoText: "EskwelaCredit repayment"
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
        kind: "repayment",
        amount,
        destination: sponsorPublicKey,
        createdAt: new Date().toISOString()
      });
      setStatus("");
    } catch (reason) {
      setStatus("");
      setError(reason instanceof Error ? reason.message : "Repayment failed.");
    }
  }

  if (!loan) {
    return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">Create a loan request before repayments.</div>;
  }

  return (
    <div className="grid gap-5">
      <WalletConnect label="Connect student Freighter" onConnect={setStudentPublicKey} />
      <BalanceCard publicKey={studentPublicKey} />
      <form className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm" onSubmit={repay}>
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Sponsor wallet
          <select
            className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3 font-mono text-sm"
            onChange={(event) => setSponsorPublicKey(event.target.value)}
            value={sponsorPublicKey}
          >
            {sponsorOptions.map((publicKey) => (
              <option key={publicKey} value={publicKey}>
                {publicKey}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Or enter sponsor public key
          <input
            className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3 font-mono text-sm"
            onChange={(event) => setSponsorPublicKey(event.target.value.trim())}
            placeholder="G..."
            value={sponsorPublicKey}
          />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Repayment amount (XLM)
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
          disabled={!studentPublicKey || !sponsorPublicKey || Boolean(status)}
          type="submit"
        >
          {status || "Send repayment with testnet XLM"}
        </button>
        {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}
      </form>
      <TransactionResult result={result} />
    </div>
  );
}
