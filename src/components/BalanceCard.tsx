"use client";

import { useEffect, useState } from "react";
import { formatXlm } from "@/lib/format";
import { getAccountBalances, getStellarExpertAccountUrl, shortenAddress } from "@/lib/stellar";
import CopyButton from "./CopyButton";

export default function BalanceCard({ publicKey }: { publicKey: string }) {
  const [balance, setBalance] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!publicKey) return;
    setLoading(true);
    setError("");
    getAccountBalances(publicKey)
      .then((result) => setBalance(result.xlm))
      .catch((reason) => setError(reason instanceof Error ? reason.message : "Balance unavailable."))
      .finally(() => setLoading(false));
  }, [publicKey]);

  if (!publicKey) return null;

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-black uppercase text-slate-500">Wallet</p>
          <p className="mt-1 font-mono text-sm text-slate-900">{shortenAddress(publicKey)}</p>
        </div>
        <CopyButton value={publicKey} />
      </div>
      <div className="mt-5">
        <p className="text-xs font-black uppercase text-slate-500">Testnet XLM balance</p>
        <p className="mt-1 text-3xl font-black text-emerald-950">
          {loading ? "Loading..." : error ? "Unavailable" : formatXlm(balance)}
        </p>
        {error ? <p className="mt-2 text-sm font-semibold text-red-700">{error}</p> : null}
      </div>
      <a
        className="mt-4 inline-flex text-sm font-bold text-emerald-800 hover:text-emerald-950"
        href={getStellarExpertAccountUrl(publicKey)}
        rel="noreferrer"
        target="_blank"
      >
        Open wallet on Stellar Expert
      </a>
    </div>
  );
}
