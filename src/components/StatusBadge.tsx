import type { LoanStatus } from "@/lib/types";

const styles: Record<LoanStatus, string> = {
  draft: "bg-slate-100 text-slate-700",
  open: "bg-cyan-100 text-cyan-800",
  funded: "bg-emerald-100 text-emerald-800",
  repaying: "bg-amber-100 text-amber-800",
  paid: "bg-teal-100 text-teal-800"
};

export default function StatusBadge({ status }: { status: LoanStatus }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black uppercase ${styles[status]}`}>
      {status}
    </span>
  );
}
