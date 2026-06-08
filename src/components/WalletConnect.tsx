"use client";

import { useState } from "react";
import { connectWallet } from "@/lib/freighter";
import { shortenAddress } from "@/lib/stellar";
import type { WalletState } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function WalletConnect({
  label = "Connect Freighter",
  onConnect
}: {
  label?: string;
  onConnect: (publicKey: string) => void;
}) {
  const [wallet, setWallet] = useState<WalletState>({
    publicKey: "",
    balance: "",
    isConnected: false,
    isConnecting: false,
    error: ""
  });

  async function connect() {
    setWallet((current) => ({ ...current, isConnecting: true, error: "" }));
    try {
      const publicKey = await connectWallet();
      setWallet({
        publicKey,
        balance: "",
        isConnected: true,
        isConnecting: false,
        error: ""
      });
      onConnect(publicKey);
    } catch (error) {
      setWallet((current) => ({
        ...current,
        isConnecting: false,
        error: error instanceof Error ? error.message : "Unable to connect Freighter."
      }));
    }
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      {wallet.isConnected ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-slate-500">Connected wallet</p>
            <p className="mt-1 font-mono text-sm text-slate-900">{shortenAddress(wallet.publicKey)}</p>
          </div>
          <CopyButton value={wallet.publicKey} />
        </div>
      ) : (
        <button
          className="focus-ring w-full rounded-md bg-emerald-700 px-4 py-3 font-black text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={wallet.isConnecting}
          onClick={connect}
          type="button"
        >
          {wallet.isConnecting ? "Connecting..." : label}
        </button>
      )}
      {wallet.error ? <p className="mt-3 text-sm font-semibold text-red-700">{wallet.error}</p> : null}
    </div>
  );
}
