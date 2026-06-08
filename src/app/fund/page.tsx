import FundingForm from "@/components/FundingForm";
import InfoCard from "@/components/InfoCard";

export default function FundPage() {
  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-black text-slate-950">Sponsor funding</h1>
        <p className="mt-2 text-slate-600">Sponsors connect Freighter and send native testnet XLM to the student wallet.</p>
      </div>
      <InfoCard title="Freighter signing" tone="warning">
        Funding uses the memo <strong>EskwelaCredit funding</strong> and opens public Stellar Expert links after submission.
      </InfoCard>
      <FundingForm />
    </main>
  );
}
