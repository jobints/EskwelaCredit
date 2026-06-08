import type { ReactNode } from "react";

export default function InfoCard({
  title,
  children,
  tone = "default"
}: {
  title: string;
  children: ReactNode;
  tone?: "default" | "warning" | "success";
}) {
  const tones = {
    default: "border-slate-200 bg-white",
    warning: "border-amber-200 bg-amber-50",
    success: "border-emerald-200 bg-emerald-50"
  };

  return (
    <section className={`rounded-lg border p-5 shadow-sm ${tones[tone]}`}>
      <h2 className="text-lg font-black text-slate-950">{title}</h2>
      <div className="mt-3 text-sm leading-6 text-slate-700">{children}</div>
    </section>
  );
}
