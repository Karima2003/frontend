import { GraduationCap } from "lucide-react";

import { StatusBadge } from "@/components/credentials/StatusBadge";
import { useI18n } from "@/components/providers/LanguageProvider";
import { mockCredentials } from "@/data/mockCredentials";
import { shortDid } from "@/lib/format";

/** Decorative preview of a credential, drawn from the demo data. */
export function HeroCredentialCard() {
  const { t, formatDate } = useI18n();
  const c = mockCredentials[0];
  if (!c) return null;
  const rows = [
    { label: t.home.cardHolder, value: c.credentialSubject.name },
    { label: t.home.cardIssuer, value: c.issuer.name },
    { label: t.home.cardIssued, value: formatDate(c.issuanceDate) },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <div
        className="absolute inset-0 translate-x-4 translate-y-5 rotate-3 rounded-3xl border border-primary-foreground/15 bg-primary-foreground/5"
        aria-hidden="true"
      />
      <div className="relative rounded-3xl bg-card p-6 text-card-foreground shadow-elegant sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="size-6" aria-hidden="true" />
          </div>
          <StatusBadge status="active" />
        </div>
        <p className="mt-6 text-xs font-semibold tracking-[0.16em] text-violet uppercase">
          {t.home.cardTitle}
        </p>
        <p className="mt-2 font-display text-3xl leading-tight">{c.credentialSubject.degree.name}</p>
        <p className="mt-1 text-sm text-muted-foreground">{c.credentialSubject.degree.field}</p>
        <dl className="mt-6 space-y-3 border-t pt-5 text-sm">
          {rows.map((r) => (
            <div key={r.label} className="flex justify-between gap-4">
              <dt className="shrink-0 text-muted-foreground">{r.label}</dt>
              <dd className="min-w-0 truncate text-right font-medium">{r.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2">
          <span className="min-w-0 truncate font-mono text-xs text-muted-foreground">
            {shortDid(c.credentialSubject.id)}
          </span>
          <span className="shrink-0 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">
            {t.common.demoData}
          </span>
        </div>
      </div>
    </div>
  );
}
