"use client";

import { clampAmount, formatDate, formatXlm, sumAmounts } from "@/lib/format";
import { getStellarExpertAccountUrl, shortenAddress } from "@/lib/stellar";
import type { FundingPayment, LoanRequest, RepaymentPayment } from "@/lib/types";
import CopyButton from "./CopyButton";
import StatusBadge from "./StatusBadge";

export default function LoanSummary({
  loan,
  fundings = [],
  repayments = []
}: {
  loan: LoanRequest | null;
  fundings?: FundingPayment[];
  repayments?: RepaymentPayment[];
}) {
  if (!loan) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">
        No loan request saved yet. Create one from the request page.
      </div>
    );
  }

  const requested = Number(loan.requestedAmount || 0);
  const totalFunded = sumAmounts(fundings);
  const totalRepaid = sumAmounts(repayments);
  const remaining = clampAmount(requested - totalRepaid);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase text-emerald-700">Education loan tracker</p>
          <h2 className="mt-1 text-2xl font-black text-slate-950">{loan.purpose}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {loan.studentName || "Student"} at {loan.school || "school"} - {loan.courseOrGrade || "grade/course not set"}
          </p>
        </div>
        <StatusBadge status={loan.status} />
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Total requested" value={formatXlm(requested)} />
        <Metric label="Total funded" value={formatXlm(totalFunded)} />
        <Metric label="Total repaid" value={formatXlm(totalRepaid)} />
        <Metric label="Remaining balance" value={formatXlm(remaining)} />
      </div>

      <div className="mt-5 grid gap-4 text-sm text-slate-700 lg:grid-cols-2">
        <div>
          <p className="font-black text-slate-950">Student wallet</p>
          <p className="mt-1 break-all font-mono text-xs">{loan.studentWallet}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton value={loan.studentWallet} />
            <a
              className="rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-bold hover:border-emerald-500"
              href={getStellarExpertAccountUrl(loan.studentWallet)}
              rel="noreferrer"
              target="_blank"
            >
              Stellar Expert
            </a>
          </div>
        </div>
        <div>
          <p>
            <span className="font-black text-slate-950">Due date:</span> {formatDate(loan.dueDate)}
          </p>
          <p className="mt-2">
            <span className="font-black text-slate-950">Repayment plan:</span> {loan.repaymentPlan}
          </p>
          {loan.proofUrl ? (
            <a className="mt-2 inline-flex font-bold text-emerald-800 hover:text-emerald-950" href={loan.proofUrl} rel="noreferrer" target="_blank">
              Proof-of-need link
            </a>
          ) : null}
        </div>
      </div>

      <p className="mt-5 rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-700">{loan.description}</p>
      <p className="mt-3 text-xs font-semibold text-slate-500">Public address preview: {shortenAddress(loan.studentWallet)}</p>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-slate-200 bg-slate-50 p-4">
      <p className="text-xs font-black uppercase text-slate-500">{label}</p>
      <p className="mt-1 text-xl font-black text-slate-950">{value}</p>
    </div>
  );
}
