import InfoCard from "@/components/InfoCard";
import TrackerClient from "@/components/TrackerClient";

export default function TrackerPage() {
  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-10">
      <InfoCard title="Public testnet record">
        The tracker reads native XLM payments from Horizon testnet for the saved student wallet, then calculates requested, funded, repaid, and remaining balances.
      </InfoCard>
      <TrackerClient />
    </main>
  );
}
