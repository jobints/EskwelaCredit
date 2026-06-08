"use client";

import { useEffect, useMemo, useState } from "react";
import FundingTable from "@/components/FundingTable";
import LoanSummary from "@/components/LoanSummary";
import RepaymentTable from "@/components/RepaymentTable";
import { formatXlm, sumAmounts } from "@/lib/format";
import { getFundingPaymentsForStudent, getRepaymentPaymentsForStudent, shortenAddress } from "@/lib/stellar";
import { getLoanRequest, getManualSponsors } from "@/lib/storage";
import type { FundingPayment, LoanRequest, RepaymentPayment } from "@/lib/types";

export default function TrackerClient() {
  const [loan, setLoan] = useState<LoanRequest | null>(null);
  const [fundings, setFundings] = useState<FundingPayment[]>([]);
  const [repayments, setRepayments] = useState<RepaymentPayment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function refresh() {
    const stored = getLoanRequest();
    setLoan(stored);
    if (!stored) return;
    setLoading(true);
    setError("");
    try {
      const fundingRows = await getFundingPaymentsForStudent(stored.studentWallet);
      const sponsorKeys = Array.from(
        new Set([...fundingRows.map((row) => row.sponsorPublicKey), ...getManualSponsors().map((row) => row.publicKey)])
      );
      const repaymentRows = await getRepaymentPaymentsForStudent(stored.studentWallet, sponsorKeys);
      setFundings(fundingRows);
      setRepayments(repaymentRows);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Unable to load Horizon payment history.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  const sponsorBreakdown = useMemo(() => {
    const keys = Array.from(new Set([...fundings.map((item) => item.sponsorPublicKey), ...repayments.map((item) => item.sponsorPublicKey)]));
    return keys.map((publicKey) => {
      const funded = sumAmounts(fundings.filter((item) => item.sponsorPublicKey === publicKey));
      const repaid = sumAmounts(repayments.filter((item) => item.sponsorPublicKey === publicKey));
      return { publicKey, funded, repaid, remaining: Math.max(0, funded - repaid) };
    });
  }, [fundings, repayments]);

  return (
    <div className="grid gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-950">Public loan tracker</h1>
          <p className="mt-2 text-sm text-slate-600">Incoming and outgoing native XLM payments from Horizon testnet.</p>
        </div>
        <button
          className="focus-ring rounded-md bg-emerald-700 px-4 py-3 text-sm font-black text-white hover:bg-emerald-800"
          disabled={loading}
          onClick={refresh}
          type="button"
        >
          {loading ? "Refreshing..." : "Refresh tracker"}
        </button>
      </div>

      {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}

      <LoanSummary fundings={fundings} loan={loan} repayments={repayments} />

      {sponsorBreakdown.length > 0 ? (
        <section>
          <h2 className="mb-3 text-xl font-black text-slate-950">Sponsor repayment targets</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {sponsorBreakdown.map((row) => (
              <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm" key={row.publicKey}>
                <p className="font-mono text-xs text-slate-600">{shortenAddress(row.publicKey)}</p>
                <p className="mt-3 text-sm">Funded: <span className="font-black">{formatXlm(row.funded)}</span></p>
                <p className="text-sm">Repaid: <span className="font-black">{formatXlm(row.repaid)}</span></p>
                <p className="text-sm">Remaining: <span className="font-black">{formatXlm(row.remaining)}</span></p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-3 text-xl font-black text-slate-950">Funding table</h2>
        <FundingTable payments={fundings} />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-black text-slate-950">Repayment table</h2>
        <RepaymentTable payments={repayments} />
      </section>
    </div>
  );
}
