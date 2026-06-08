"use client";

import { useEffect, useState } from "react";
import { isValidPublicKey } from "@/lib/stellar";
import { getLoanRequest, saveLoanRequest } from "@/lib/storage";
import type { LoanRequest, LoanStatus } from "@/lib/types";
import StatusBadge from "./StatusBadge";

const configuredStudentWallet = process.env.NEXT_PUBLIC_STUDENT_WALLET || "";

const initialLoan: LoanRequest = {
  id: "",
  studentName: "",
  school: "",
  courseOrGrade: "",
  purpose: "Exam permit balance",
  requestedAmount: "800",
  dueDate: "",
  repaymentPlan: "Four small repayments after allowance dates",
  studentWallet: configuredStudentWallet,
  proofUrl: "",
  description: "A student in Pasig needs short-term support for a school requirement.",
  status: "open",
  createdAt: ""
};

export default function LoanRequestForm() {
  const [loan, setLoan] = useState<LoanRequest>(initialLoan);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const stored = getLoanRequest();
    if (stored) setLoan(stored);
  }, []);

  function update<K extends keyof LoanRequest>(key: K, value: LoanRequest[K]) {
    setLoan((current) => ({ ...current, [key]: value }));
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!isValidPublicKey(loan.studentWallet)) {
      setError("Enter a valid Stellar testnet public key for the student wallet.");
      return;
    }
    if (!Number.isFinite(Number(loan.requestedAmount)) || Number(loan.requestedAmount) <= 0) {
      setError("Requested amount must be greater than 0 XLM.");
      return;
    }

    const nextLoan: LoanRequest = {
      ...loan,
      id: loan.id || crypto.randomUUID(),
      createdAt: loan.createdAt || new Date().toISOString()
    };
    saveLoanRequest(nextLoan);
    setLoan(nextLoan);
    setMessage("Loan request saved locally. You can now open the funding and tracker pages.");
  }

  return (
    <form className="grid gap-5" onSubmit={submit}>
      <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
        <div>
          <p className="text-sm font-black text-slate-950">Request status</p>
          <p className="text-xs text-slate-600">Stored in this browser for the MVP demo.</p>
        </div>
        <StatusBadge status={loan.status} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Student name or nickname" value={loan.studentName} onChange={(value) => update("studentName", value)} required />
        <Field label="School" value={loan.school} onChange={(value) => update("school", value)} required />
        <Field label="Course or grade level" value={loan.courseOrGrade} onChange={(value) => update("courseOrGrade", value)} required />
        <Field label="Loan purpose" value={loan.purpose} onChange={(value) => update("purpose", value)} required />
        <Field label="Requested amount (XLM)" type="number" value={loan.requestedAmount} onChange={(value) => update("requestedAmount", value)} required />
        <Field label="Due date" type="date" value={loan.dueDate} onChange={(value) => update("dueDate", value)} required />
      </div>

      <label className="grid gap-2 text-sm font-bold text-slate-800">
        Student wallet public key
        <input
          className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3 font-mono text-sm"
          onChange={(event) => update("studentWallet", event.target.value.trim())}
          placeholder="G..."
          required
          value={loan.studentWallet}
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Proof-of-need URL" type="url" value={loan.proofUrl} onChange={(value) => update("proofUrl", value)} />
        <label className="grid gap-2 text-sm font-bold text-slate-800">
          Status
          <select
            className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3"
            onChange={(event) => update("status", event.target.value as LoanStatus)}
            value={loan.status}
          >
            <option value="draft">Draft</option>
            <option value="open">Open</option>
            <option value="funded">Funded</option>
            <option value="repaying">Repaying</option>
            <option value="paid">Paid</option>
          </select>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-bold text-slate-800">
        Repayment plan
        <textarea
          className="focus-ring min-h-24 rounded-md border border-slate-300 bg-white px-3 py-3"
          onChange={(event) => update("repaymentPlan", event.target.value)}
          required
          value={loan.repaymentPlan}
        />
      </label>

      <label className="grid gap-2 text-sm font-bold text-slate-800">
        Short description
        <textarea
          className="focus-ring min-h-28 rounded-md border border-slate-300 bg-white px-3 py-3"
          onChange={(event) => update("description", event.target.value)}
          required
          value={loan.description}
        />
      </label>

      {error ? <p className="rounded-md bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p> : null}
      {message ? <p className="rounded-md bg-emerald-50 p-3 text-sm font-bold text-emerald-800">{message}</p> : null}

      <button className="focus-ring rounded-md bg-emerald-700 px-5 py-3 font-black text-white hover:bg-emerald-800" type="submit">
        Save loan request
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-bold text-slate-800">
      {label}
      <input
        className="focus-ring rounded-md border border-slate-300 bg-white px-3 py-3"
        onChange={(event) => onChange(event.target.value)}
        required={required}
        type={type}
        value={value}
      />
    </label>
  );
}
