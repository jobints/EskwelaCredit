import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "EskwelaCredit",
  description: "A Stellar testnet education loan tracker for students and trusted sponsors."
};

const navItems = [
  ["Request", "/request"],
  ["Fund", "/fund"],
  ["Repay", "/repay"],
  ["Tracker", "/tracker"]
];

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-emerald-900/10 bg-white/80 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link className="text-xl font-black tracking-normal text-emerald-950" href="/">
              EskwelaCredit
            </Link>
            <div className="flex flex-wrap gap-2 text-sm font-semibold text-slate-700">
              {navItems.map(([label, href]) => (
                <Link
                  className="rounded-md px-3 py-2 hover:bg-emerald-50 hover:text-emerald-900"
                  href={href}
                  key={href}
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
