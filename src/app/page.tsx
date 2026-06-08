import Link from "next/link";
import InfoCard from "@/components/InfoCard";

export default function Home() {
  return (
    <main>
      <section className="mx-auto grid min-h-[calc(100vh-82px)] max-w-6xl content-center gap-8 px-4 py-12">
        <div className="max-w-3xl">
          <p className="text-sm font-black uppercase text-emerald-700">Financial Inclusion - Stellar testnet</p>
          <h1 className="mt-4 text-4xl font-black tracking-normal text-slate-950 sm:text-6xl">EskwelaCredit</h1>
          <p className="mt-5 text-xl leading-8 text-slate-700">
            EskwelaCredit helps students raise urgent school funds from trusted sponsors, then track repayments with public Stellar testnet transactions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="rounded-md bg-emerald-700 px-5 py-3 font-black text-white hover:bg-emerald-800" href="/request">
              Create request
            </Link>
            <Link className="rounded-md border border-slate-300 bg-white px-5 py-3 font-black text-slate-800 hover:border-emerald-500" href="/tracker">
              View tracker
            </Link>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <InfoCard title="Problem">
            Student loans from relatives, alumni, and community sponsors often rely on chats and screenshots. EskwelaCredit gives both sides one clear tracker for funding, repayments, and remaining balance.
          </InfoCard>
          <InfoCard title="Solution">
            Built with Stellar testnet payments and public transaction history, EskwelaCredit turns informal student support into a transparent education loan tracker.
          </InfoCard>
          <InfoCard title="Testnet only" tone="warning">
            This MVP uses Freighter and Horizon testnet. It is not real lending, credit scoring, custody, KYC, or a legal loan claim.
          </InfoCard>
        </div>
      </section>
    </main>
  );
}
