import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-8", className)} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M32 12 50 20v12c0 11-7.5 18-18 21-10.5-3-18-10-18-21V20z"
        fill="none"
        className="stroke-primary-foreground"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="m24 32 6 6 11-12"
        fill="none"
        className="stroke-violet-soft"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="text-lg font-semibold tracking-tight">
        Diploma<span className="text-violet">Chain</span>
      </span>
    </span>
  );
}
