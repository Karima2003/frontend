import { GraduationCap } from "lucide-react";

import { StatusBadge } from "@/components/credentials/StatusBadge";
import { useI18n } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";
import type { HeldCredential } from "@/services/credentials";

export function DiplomaCard({
  item,
  selected,
  onSelect,
}: {
  item: HeldCredential;
  selected: boolean;
  onSelect: () => void;
}) {
  const { formatDate } = useI18n();
  const { credential: c, status } = item;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "w-full cursor-pointer rounded-2xl border bg-card p-5 text-left shadow-card transition-colors",
        selected ? "border-violet ring-2 ring-violet/25" : "hover:border-violet/50",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <GraduationCap className="size-5" aria-hidden="true" />
        </div>
        <StatusBadge status={status} />
      </div>
      <p className="mt-4 font-display text-2xl leading-tight">{c.credentialSubject.degree.name}</p>
      <p className="mt-1 text-sm text-muted-foreground">{c.credentialSubject.degree.field}</p>
      <p className="mt-4 truncate text-sm font-medium">{c.issuer.name}</p>
      <p className="text-xs text-muted-foreground">{formatDate(c.issuanceDate)}</p>
    </button>
  );
}
