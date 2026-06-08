import { formatDateTime, formatXlm } from "@/lib/format";
import { getStellarExpertTxUrl, shortenAddress } from "@/lib/stellar";
import type { FundingPayment } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function FundingTable({ payments }: { payments: FundingPayment[] }) {
  if (payments.length === 0) {
    return <div className="rounded-lg border border-dashed border-slate-300 bg-white p-6 text-center text-slate-600">No incoming native XLM funding payments found yet.</div>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Sponsor</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Time</th>
              <th className="px-4 py-3">Transaction</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td className="px-4 py-3 font-mono text-xs">{shortenAddress(payment.sponsorPublicKey)}</td>
                <td className="px-4 py-3 font-bold">{formatXlm(payment.amount)}</td>
                <td className="px-4 py-3 text-slate-600">{formatDateTime(payment.createdAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <a className="font-bold text-emerald-800 hover:text-emerald-950" href={getStellarExpertTxUrl(payment.transactionHash)} rel="noreferrer" target="_blank">
                      View
                    </a>
                    <CopyButton label="Hash" value={payment.transactionHash} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
