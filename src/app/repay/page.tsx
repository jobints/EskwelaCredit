import InfoCard from "@/components/InfoCard";
import RepaymentForm from "@/components/RepaymentForm";

export default function RepayPage() {
  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-black text-slate-950">Student repayment</h1>
        <p className="mt-2 text-slate-600">The student connects Freighter and sends native testnet XLM back to a sponsor.</p>
      </div>
      <InfoCard title="Repayment proof" tone="warning">
        Repayments use the memo <strong>EskwelaCredit repayment</strong>. The tracker shows outgoing student payments to sponsors as repayments or possible repayments.
      </InfoCard>
      <RepaymentForm />
    </main>
  );
}
