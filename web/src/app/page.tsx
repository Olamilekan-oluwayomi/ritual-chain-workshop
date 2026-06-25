"use client";

import { useCallback, useEffect, useState } from "react";
import { WalletConnect } from "@/components/WalletConnect";
import { CreateBountyForm } from "@/components/CreateBountyForm";
import { LoadBountyPanel } from "@/components/LoadBountyPanel";
import { BountyView } from "@/components/BountyView";
import { useRecentBounties } from "@/hooks/useRecentBounties";
import { isContractConfigured, contractAddress } from "@/config/contract";
import { ritualChain } from "@/config/wagmi";
import { shortenAddress } from "@/lib/format";
import { Notice } from "@/components/ui";

export default function Home() {
  const [selectedId, setSelectedId] = useState<bigint | null>(null);
  const { ids, add } = useRecentBounties();

  // Track any opened bounty in the recent list too. `add` is a no-op when the
  // id is already most-recent, so this won't loop.
  useEffect(() => {
    if (selectedId !== null) add(selectedId);
  }, [selectedId, add]);

  const handleCreated = useCallback(
    (id: bigint) => {
      add(id);
      setSelectedId(id);
    },
    [add],
  );

  return (
    <div className="min-h-full">
      {/* Letterhead */}
      <header className="sticky top-0 z-10 border-b border-brass-500/20 bg-ink-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-sm border border-brass-500/40 bg-ink-800 font-display text-sm font-semibold text-brass-300">
              AI
            </div>
            <div>
              <h1 className="font-display text-sm font-semibold leading-tight tracking-wide">
                AI Bounty Judge
              </h1>
              <p className="font-mono text-[10px] uppercase leading-tight tracking-[0.16em] text-text-600">
                Docket · {ritualChain.name}
              </p>
            </div>
          </div>
          <WalletConnect />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {/* Hero / explanation */}
        <section className="relative mb-10">
          <span className="ruling-stamp absolute -top-2 right-0 hidden rounded-full px-4 py-1.5 text-[10px] sm:block">
            Advisory ruling only
          </span>

          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brass-300">
            Case procedure
          </p>
          <h2 className="mt-2 max-w-xl font-display text-3xl font-medium italic leading-[1.1] tracking-tight sm:text-4xl">
            Bounties, argued by the crowd, ruled by AI.
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-400">
            Submissions are exhibits. After the deadline, Ritual AI weighs every entry against
            your rubric and hands down a ruling. The bounty owner still delivers the verdict.
          </p>

          <ul className="mt-6 flex flex-wrap gap-2 text-xs text-text-400">
            <li className="rounded-sm border border-white/10 bg-ink-800 px-3 py-1.5">
              <span className="mr-1.5 font-mono text-brass-300">§1</span>
              The AI&apos;s ruling is advisory — the owner hands down the verdict.
            </li>
            <li className="rounded-sm border border-white/10 bg-ink-800 px-3 py-1.5">
              <span className="mr-1.5 font-mono text-brass-300">§2</span>
              Every submission is weighed together, only after the deadline closes.
            </li>
            <li className="rounded-sm border border-white/10 bg-ink-800 px-3 py-1.5">
              <span className="mr-1.5 font-mono text-brass-300">§3</span>
              One verdict, one winner — the reward stays locked until then.
            </li>
          </ul>
        </section>

        {!isContractConfigured && (
          <div className="mb-6">
            <Notice tone="amber">
              No contract address configured. Copy <code className="font-mono">.env.example</code>{" "}
              to <code className="font-mono">.env.local</code> and set{" "}
              <code className="font-mono">NEXT_PUBLIC_CONTRACT_ADDRESS</code> to start interacting
              on-chain.
            </Notice>
          </div>
        )}

        {/* Dashboard: create + load */}
        <section>
          <div className="ledger-rule mb-5" />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <CreateBountyForm onCreated={handleCreated} />
            <LoadBountyPanel selectedId={selectedId} onSelect={setSelectedId} recentIds={ids} />
          </div>
        </section>

        {/* Selected bounty */}
        {selectedId !== null && (
          <section className="mt-6">
            <BountyView bountyId={selectedId} />
          </section>
        )}

        <footer className="mt-12 border-t border-white/10 pt-4 font-mono text-xs text-text-600">
          {contractAddress ? (
            <>
              Filed on contract{" "}
              <span className="text-brass-300">{shortenAddress(contractAddress, 6)}</span> ·
              Chain {ritualChain.id}
            </>
          ) : (
            <>Workshop demo · {ritualChain.name}</>
          )}
        </footer>
      </main>
    </div>
  );
}
