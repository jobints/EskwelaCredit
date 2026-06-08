import { Networks } from "@stellar/stellar-sdk";

async function withTimeout<T>(promise: Promise<T>, message: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => {
      window.setTimeout(() => reject(new Error(message)), 3000);
    })
  ]);
}

export async function isFreighterInstalled(): Promise<boolean> {
  try {
    const freighter = await import("@stellar/freighter-api");
    const result = await withTimeout(
      freighter.isConnected(),
      "Freighter did not respond. Install or unlock the extension."
    );
    return Boolean(result.isConnected);
  } catch {
    return false;
  }
}

export async function connectWallet(): Promise<string> {
  const freighter = await import("@stellar/freighter-api");
  const connected = await withTimeout(
    freighter.isConnected(),
    "Freighter did not respond. Install or unlock the extension."
  );
  if (!connected.isConnected) {
    throw new Error("Freighter is not installed or not available in this browser.");
  }

  const access = freighter.requestAccess
    ? await withTimeout(freighter.requestAccess(), "Freighter approval timed out.")
    : null;

  if (access && "error" in access && access.error) {
    throw new Error(String(access.error));
  }

  return getPublicKey();
}

export async function getPublicKey(): Promise<string> {
  const freighter = await import("@stellar/freighter-api");
  const result = await withTimeout(freighter.getAddress(), "Freighter address request timed out.");
  if (result.error) throw new Error(result.error);
  return result.address;
}

export async function signTransactionXdr(xdr: string): Promise<string> {
  const freighter = await import("@stellar/freighter-api");
  const result = await withTimeout(
    freighter.signTransaction(xdr, { networkPassphrase: Networks.TESTNET }),
    "Freighter signature request timed out."
  );
  if (typeof result === "string") return result;
  if ("error" in result && result.error) throw new Error(String(result.error));
  return result.signedTxXdr;
}
