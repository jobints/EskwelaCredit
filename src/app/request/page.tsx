import InfoCard from "@/components/InfoCard";
import LoanRequestForm from "@/components/LoanRequestForm";

export default function RequestPage() {
  return (
    <main className="mx-auto grid max-w-4xl gap-6 px-4 py-10">
      <div>
        <h1 className="text-3xl font-black text-slate-950">Student loan request</h1>
        <p className="mt-2 text-slate-600">Create the local MVP record sponsors and judges will use for the demo flow.</p>
      </div>
      <InfoCard title="Student setup" tone="warning">
        If <code>NEXT_PUBLIC_STUDENT_WALLET</code> is empty, paste the student wallet public key here. Never enter a secret key.
      </InfoCard>
      <LoanRequestForm />
    </main>
  );
}
