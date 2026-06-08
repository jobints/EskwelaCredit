import {
  Asset,
  BASE_FEE,
  Horizon,
  Memo,
  Networks,
  Operation,
  StrKey,
  TransactionBuilder
} from "@stellar/stellar-sdk";
import type { FundingPayment, RepaymentPayment } from "./types";

const HORIZON_URL =
  process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL || "https://horizon-testnet.stellar.org";

type PaymentOperation = Horizon.ServerApi.PaymentOperationRecord;

export function getServer(): Horizon.Server {
  return new Horizon.Server(HORIZON_URL);
}

export function getNetworkPassphrase(): string {
  return Networks.TESTNET;
}

export function isValidPublicKey(publicKey: string): boolean {
  return StrKey.isValidEd25519PublicKey(publicKey.trim());
}

export function shortenAddress(publicKey: string): string {
  if (!publicKey) return "";
  return `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`;
}

export function stroopsToXlm(stroops: string | number): string {
  return (Number(stroops) / 10_000_000).toFixed(7).replace(/0+$/, "").replace(/\.$/, "");
}

export function xlmToStroops(xlm: string | number): string {
  return Math.round(Number(xlm) * 10_000_000).toString();
}

export async function getAccountBalances(publicKey: string): Promise<{ xlm: string }> {
  const account = await getServer().loadAccount(publicKey);
  const native = account.balances.find((balance) => balance.asset_type === "native");
  return { xlm: native?.balance ?? "0" };
}

export async function createPaymentTransaction({
  sourcePublicKey,
  destinationPublicKey,
  amount,
  memoText
}: {
  sourcePublicKey: string;
  destinationPublicKey: string;
  amount: string;
  memoText: string;
}): Promise<string> {
  if (!isValidPublicKey(sourcePublicKey)) throw new Error("Source wallet is not a valid Stellar public key.");
  if (!isValidPublicKey(destinationPublicKey)) {
    throw new Error("Destination wallet is not a valid Stellar public key.");
  }
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
    throw new Error("Enter an amount greater than 0.");
  }

  const source = await getServer().loadAccount(sourcePublicKey);
  const transaction = new TransactionBuilder(source, {
    fee: BASE_FEE,
    networkPassphrase: getNetworkPassphrase()
  })
    .addOperation(
      Operation.payment({
        destination: destinationPublicKey,
        asset: Asset.native(),
        amount: Number(amount).toFixed(7)
      })
    )
    .addMemo(Memo.text(memoText.slice(0, 28)))
    .setTimeout(60)
    .build();

  return transaction.toXDR();
}

export async function submitSignedTransaction(signedXdr: string): Promise<string> {
  const transaction = TransactionBuilder.fromXDR(signedXdr, getNetworkPassphrase());
  const result = await getServer().submitTransaction(transaction);
  return result.hash;
}

export async function getIncomingPayments(publicKey: string): Promise<PaymentOperation[]> {
  const response = await getServer()
    .payments()
    .forAccount(publicKey)
    .order("desc")
    .limit(100)
    .call();
  return response.records.filter(
    (record): record is PaymentOperation =>
      record.type === "payment" &&
      record.asset_type === "native" &&
      "to" in record &&
      record.to === publicKey
  );
}

export async function getOutgoingPayments(publicKey: string): Promise<PaymentOperation[]> {
  const response = await getServer()
    .payments()
    .forAccount(publicKey)
    .order("desc")
    .limit(100)
    .call();
  return response.records.filter(
    (record): record is PaymentOperation =>
      record.type === "payment" &&
      record.asset_type === "native" &&
      "from" in record &&
      record.from === publicKey
  );
}

export async function getFundingPaymentsForStudent(studentPublicKey: string): Promise<FundingPayment[]> {
  const payments = await getIncomingPayments(studentPublicKey);
  return payments.map((payment) => ({
    id: payment.id,
    sponsorPublicKey: payment.from,
    studentPublicKey,
    amount: payment.amount,
    asset: "XLM",
    transactionHash: payment.transaction_hash,
    createdAt: payment.created_at
  }));
}

export async function getRepaymentPaymentsForStudent(
  studentPublicKey: string,
  sponsorPublicKeys: string[]
): Promise<RepaymentPayment[]> {
  const sponsors = new Set(sponsorPublicKeys);
  const payments = await getOutgoingPayments(studentPublicKey);
  return payments
    .filter((payment) => sponsors.size === 0 || sponsors.has(payment.to))
    .map((payment) => ({
      id: payment.id,
      studentPublicKey,
      sponsorPublicKey: payment.to,
      amount: payment.amount,
      asset: "XLM",
      transactionHash: payment.transaction_hash,
      createdAt: payment.created_at
    }));
}

export function getStellarExpertTxUrl(hash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${hash}`;
}

export function getStellarExpertAccountUrl(publicKey: string): string {
  return `https://stellar.expert/explorer/testnet/account/${publicKey}`;
}
