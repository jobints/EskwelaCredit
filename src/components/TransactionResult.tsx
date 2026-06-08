import { getStellarExpertTxUrl, shortenAddress } from "@/lib/stellar";
import type { TransactionResult as TransactionResultType } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function TransactionResult({ result }: { result: TransactionResultType | null }) {
  if (!result) return null;

  return (
    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
      <p className="text-sm font-black text-emerald-900">
        {result.kind === "funding" ? "Funding submitted" : "Repayment submitted"}
      </p>
      <div className="mt-3 grid gap-2 text-sm text-emerald-950">
        <p>Amount: {result.amount} XLM</p>
        <p>Destination: {shortenAddress(result.destination)}</p>
        <p className="break-all font-mono text-xs">Hash: {result.hash}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <a
          className="rounded-md bg-emerald-700 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-800"
          href={getStellarExpertTxUrl(result.hash)}
          rel="noreferrer"
          target="_blank"
        >
          View Stellar Expert
        </a>
        <CopyButton label="Copy hash" value={result.hash} />
      </div>
    </div>
  );
}
