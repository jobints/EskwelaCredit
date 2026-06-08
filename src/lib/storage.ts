"use client";

import type { LoanRequest, Sponsor } from "./types";

const LOAN_KEY = "eskwelacredit.loan";
const SPONSORS_KEY = "eskwelacredit.manualSponsors";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

export function getLoanRequest(): LoanRequest | null {
  if (!canUseStorage()) return null;
  const raw = window.localStorage.getItem(LOAN_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as LoanRequest;
  } catch {
    return null;
  }
}

export function saveLoanRequest(loan: LoanRequest): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(LOAN_KEY, JSON.stringify(loan));
}

export function clearLoanRequest(): void {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(LOAN_KEY);
}

export function getManualSponsors(): Sponsor[] {
  if (!canUseStorage()) return [];
  const raw = window.localStorage.getItem(SPONSORS_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Sponsor[];
  } catch {
    return [];
  }
}

export function saveManualSponsor(sponsor: Sponsor): void {
  if (!canUseStorage()) return;
  const current = getManualSponsors();
  const exists = current.some((item) => item.publicKey === sponsor.publicKey);
  const next = exists ? current : [...current, sponsor];
  window.localStorage.setItem(SPONSORS_KEY, JSON.stringify(next));
}

export function clearDemoData(): void {
  clearLoanRequest();
  if (!canUseStorage()) return;
  window.localStorage.removeItem(SPONSORS_KEY);
}
