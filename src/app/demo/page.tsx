import Link from "next/link";
import InfoCard from "@/components/InfoCard";

const steps = [
  "Create a student request for an exam permit balance.",
  "Connect a sponsor Freighter wallet and fund the student with testnet XLM.",
  "Open the tracker and show incoming funding records with Stellar Expert links.",
  "Connect the student Freighter wallet and repay a sponsor.",
  "Refresh the tracker and show total funded, total repaid, remaining balance, and sponsor-specific targets."
];

export default function DemoPage() {
  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-black text-slate-950">Demo script and judging pitch</h1>
        <p className="mt-2 text-slate-600">
          A student in Pasig needs help paying an exam permit balance. Three alumni sponsors fund the request with testnet XLM. The student repays in small amounts. Everyone sees funding, repayments, remaining balance, and transaction proof in one public page.
        </p>
      </div>
      <InfoCard title="Pitch">
        Built with Stellar testnet payments and public transaction history, EskwelaCredit turns informal student support into a transparent education loan tracker.
      </InfoCard>
      <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-xl font-black text-slate-950">Judge walkthrough</h2>
        <ol className="mt-4 grid gap-3">
          {steps.map((step, index) => (
            <li className="rounded-md bg-slate-50 p-4 text-sm font-semibold text-slate-700" key={step}>
              {index + 1}. {step}
            </li>
          ))}
        </ol>
      </section>
      <section className="grid gap-3 sm:grid-cols-2">
        <Link className="rounded-md bg-emerald-700 px-5 py-3 text-center font-black text-white hover:bg-emerald-800" href="/request">
          Start demo
        </Link>
        <Link className="rounded-md border border-slate-300 bg-white px-5 py-3 text-center font-black text-slate-800 hover:border-emerald-500" href="/tracker">
          Open tracker
        </Link>
      </section>
    </main>
  );
}
