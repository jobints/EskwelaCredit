# EskwelaCredit

EskwelaCredit is a Stellar-powered education loan tracker for students and trusted sponsors.

## Problem

Students often need urgent small funds for tuition balances, exam permits, school supplies, uniforms, transport, or project fees. Help from relatives, alumni, and community sponsors often relies on private chats, screenshots, and informal promises. Sponsors do not get a clear repayment view.

## Solution

EskwelaCredit gives students a public testnet tracker for one school-related loan request. Sponsors fund the student with Stellar testnet XLM, the student repays sponsors over time, and everyone can see funding, repayments, remaining balance, due date, and transaction proof.

## Why Stellar

Stellar is core to the product because the tracker reads public testnet payment history from Horizon and links every funding or repayment transaction to Stellar Expert. Native XLM testnet payments make the demo fast, transparent, and easy to verify without custody, secret keys, or a database.

## MVP Features

- Student loan request stored in localStorage
- Freighter wallet connection for sponsors and students
- Native XLM funding payments on Stellar testnet
- Native XLM repayment payments on Stellar testnet
- Public Horizon tracker for incoming funding and outgoing repayment records
- Total requested, funded, repaid, and remaining balance
- Sponsor-specific funded, repaid, and remaining repayment targets
- Stellar Expert testnet links for accounts and transactions
- Proof-of-need link section
- Demo page for judges

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- @stellar/stellar-sdk v14
- @stellar/freighter-api
- Stellar testnet
- Horizon testnet
- Freighter wallet
- localStorage for MVP loan data

## Setup

Users need:

- Node.js 18+
- npm
- Chrome
- Freighter wallet
- Stellar testnet account with friendbot-funded XLM

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

```env
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
NEXT_PUBLIC_STUDENT_WALLET=
```

If `NEXT_PUBLIC_STUDENT_WALLET` is empty, paste the student wallet public key in the request setup screen.

## How To Get Testnet XLM

1. Create or select a testnet account in Freighter.
2. Copy the public key.
3. Use Stellar Friendbot: `https://friendbot.stellar.org?addr=YOUR_PUBLIC_KEY`
4. Refresh the balance in EskwelaCredit after funding.

## How To Run Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Demo Script

A student in Pasig needs help paying an exam permit balance. Three alumni sponsors fund the request with testnet XLM. The student repays in small amounts. Everyone sees funding, repayments, remaining balance, and transaction proof in one public page.

Recommended flow:

1. Open `/request` and save the student education loan request.
2. Open `/fund`, connect a sponsor Freighter wallet, and fund the student with testnet XLM.
3. Open `/tracker` and show the incoming funding transaction.
4. Open `/repay`, connect the student wallet, and repay a sponsor.
5. Refresh `/tracker` and show totals, repayment rows, sponsor targets, and Stellar Expert links.

## Known Limitations

- Testnet only
- No real lending, interest, credit scoring, collateral, KYC, custody, authentication, legal claims, or automatic collections
- localStorage is used for MVP loan data
- Repayment memo filtering is not guaranteed from the payments endpoint, so outgoing payments to known sponsors may be labeled as possible repayments
- Proof of need is links only, with no file upload
- No database or multi-student dashboard

## Future Improvements

- USDC support
- Sponsor-specific repayment targets
- Receipt or proof image uploads
- Verifier wallet approvals
- Scholarship mode with no repayment
- Multi-student dashboard
- Exportable loan statement
- SMS or email reminders
- Privacy controls
- Claimable balance milestone releases

## Submission Summary

- Project name: EskwelaCredit
- Track: Track 2 Financial Inclusion & Everyday Payments
- Network: Stellar testnet
- Stellar use: native XLM payments, Freighter signing, Horizon payment history, Stellar Expert transaction proof
- Core value: transparent student support and repayment tracking for trusted sponsors, alumni, relatives, and community groups
