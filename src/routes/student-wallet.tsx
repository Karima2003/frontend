import { createFileRoute } from "@tanstack/react-router";
import { Wallet } from "lucide-react";
import { useEffect, useState } from "react";

import { CopyButton } from "@/components/credentials/CopyButton";
import { DemoNotice } from "@/components/credentials/DemoNotice";
import { ConnectWalletButton } from "@/components/layout/ConnectWalletButton";
import { PageHeader } from "@/components/layout/PageHeader";
import { useI18n } from "@/components/providers/LanguageProvider";
import { useWallet } from "@/components/providers/WalletProvider";
import { DiplomaCard } from "@/components/student/DiplomaCard";
import { DiplomaDetails } from "@/components/student/DiplomaDetails";
import { SharePanel } from "@/components/student/SharePanel";
import { pageMeta } from "@/lib/seo";
import { credentialRepository, type HeldCredential } from "@/services/credentials";

export const Route = createFileRoute("/student-wallet")({
  head: () => ({
    meta: pageMeta(
      "Student Wallet – DiplomaChain",
      "Hold your university diplomas as verifiable credentials, check their status and share them with selective disclosure.",
    ),
  }),
  component: StudentWallet,
});

function StudentWallet() {
  const { t } = useI18n();
  const { account } = useWallet();
  const s = t.student;
  const [items, setItems] = useState<HeldCredential[] | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Credentials depend on the connected wallet, which exists only in the browser.
  useEffect(() => {
    if (!account) {
      setItems(null);
      setSelectedId(null);
      return;
    }
    let cancelled = false;
    void credentialRepository.listForHolder(account.did).then((list) => {
      if (cancelled) return;
      setItems(list);
      setSelectedId(list[0]?.credential.id ?? null);
    });
    return () => {
      cancelled = true;
    };
  }, [account]);

  const selected = items?.find((i) => i.credential.id === selectedId) ?? null;

  return (
    <>
      <PageHeader eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {!account ? (
          <section className="mx-auto max-w-xl rounded-2xl border bg-card p-8 text-center shadow-card sm:p-10">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
              <Wallet className="size-7" aria-hidden="true" />
            </div>
            <h2 className="mt-6 text-xl font-semibold">{s.connectTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{s.connectDesc}</p>
            <div className="mt-7 flex justify-center">
              <ConnectWalletButton size="xl" />
            </div>
          </section>
        ) : (
          <div className="space-y-8">
            <section className="rounded-2xl border bg-card p-6 shadow-card">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{s.didLabel}</p>
                  <p className="mt-1 font-mono text-sm break-all" data-testid="student-did">
                    {account.did}
                  </p>
                </div>
                <CopyButton value={account.did} />
              </div>
              {account.kind === "demo" && (
                <DemoNotice className="mt-5">{t.common.prototypeNote}</DemoNotice>
              )}
            </section>

            <section>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-semibold">{s.collection}</h2>
                {items && (
                  <p className="text-sm text-muted-foreground">
                    {items.length} {s.count}
                  </p>
                )}
              </div>
              {!items ? (
                <p className="mt-4 text-sm text-muted-foreground">{s.loading}</p>
              ) : (
                <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => (
                    <DiplomaCard
                      key={item.credential.id}
                      item={item}
                      selected={item.credential.id === selectedId}
                      onSelect={() => setSelectedId(item.credential.id)}
                    />
                  ))}
                </div>
              )}
            </section>

            {selected && (
              <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                <DiplomaDetails item={selected} />
                <SharePanel key={selected.credential.id} credential={selected.credential} />
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
