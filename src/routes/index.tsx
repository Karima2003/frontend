import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  EyeOff,
  Fingerprint,
  GraduationCap,
  ScanLine,
  Share2,
  ShieldCheck,
  Wallet,
  FileCheck2,
  Ban,
} from "lucide-react";

import { DemoNotice } from "@/components/credentials/DemoNotice";
import { HeroCredentialCard } from "@/components/home/HeroCredentialCard";
import { useI18n } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta(
      "DiplomaChain – Decentralized Academic Credential Verification",
      "Issue, hold and verify university diplomas as W3C Verifiable Credentials, with self-sovereign identity and Ethereum.",
    ),
  }),
  component: Index,
});

const STEP_ICONS = [Building2, Wallet, Share2, ScanLine];
const PILLAR_ICONS = [Fingerprint, FileCheck2, EyeOff, Ban];
const STANDARDS = ["Self-Sovereign Identity", "W3C DID", "W3C Verifiable Credentials", "Ethereum"];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="text-xs font-semibold tracking-[0.18em] text-violet uppercase">{children}</p>
  );
}

function Index() {
  const { t } = useI18n();
  const h = t.home;

  return (
    <>
      <section className="relative overflow-hidden bg-hero text-primary-foreground">
        <div className="absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div>
            <p className="inline-flex max-w-full rounded-full border border-primary-foreground/20 bg-primary-foreground/5 px-3.5 py-1.5 text-xs font-medium text-primary-foreground/85">
              {h.badge}
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance sm:text-6xl lg:text-7xl">
              {h.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/75">{h.subtitle}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="accent" size="xl">
                <Link to="/" hash="portals">
                  {h.getStarted}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="onDark" size="xl">
                <Link to="/" hash="how-it-works">
                  {h.howLink}
                </Link>
              </Button>
            </div>
          </div>
          <HeroCredentialCard />
        </div>
      </section>

      <section id="portals" className="scroll-mt-20 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{h.portalsEyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            {h.portalsTitle}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="flex flex-col rounded-2xl border bg-card p-7 shadow-card sm:p-9">
              <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <GraduationCap className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{h.studentTitle}</h3>
              <p className="mt-3 flex-1 text-muted-foreground">{h.studentDesc}</p>
              <Button asChild size="lg" className="mt-8 self-start px-5">
                <Link to="/student-wallet">
                  {h.studentCta}
                  <ArrowRight />
                </Link>
              </Button>
            </article>
            <article className="flex flex-col rounded-2xl bg-primary p-7 text-primary-foreground shadow-elegant sm:p-9">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary-foreground/10">
                <ShieldCheck className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">{h.employerTitle}</h3>
              <p className="mt-3 flex-1 text-primary-foreground/75">{h.employerDesc}</p>
              <Button asChild variant="accent" size="lg" className="mt-8 self-start px-5">
                <Link to="/employer-portal">
                  {h.employerCta}
                  <ArrowRight />
                </Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-20 border-y bg-card py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>{h.howEyebrow}</Eyebrow>
          <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">
            {h.howTitle}
          </h2>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {h.steps.map((step, i) => {
              const Icon = STEP_ICONS[i] ?? Building2;
              return (
                <li key={step.title} className="relative border-t-2 border-primary/15 pt-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl text-violet">0{i + 1}</span>
                    <Icon className="size-5 text-muted-foreground" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section id="security" className="scroll-mt-20 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <Eyebrow>{h.securityEyebrow}</Eyebrow>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              {h.securityTitle}
            </h2>
            <p className="mt-4 text-muted-foreground">{h.securityDesc}</p>
            <p className="mt-8 text-sm font-semibold">{h.standardsTitle}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {STANDARDS.map((s) => (
                <li
                  key={s}
                  className="rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
            <DemoNotice className="mt-8">{t.common.prototypeNote}</DemoNotice>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {h.pillars.map((p, i) => {
              const Icon = PILLAR_ICONS[i] ?? Fingerprint;
              return (
                <article key={p.title} className="rounded-2xl border bg-card p-6 shadow-card">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 lg:px-8 lg:pb-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-hero px-6 py-12 text-primary-foreground sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl">{h.ctaTitle}</h2>
            <p className="mt-2 text-primary-foreground/75">{h.ctaDesc}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-0 lg:shrink-0">
            <Button asChild variant="accent" size="xl">
              <Link to="/student-wallet">{t.nav.student}</Link>
            </Button>
            <Button asChild variant="onDark" size="xl">
              <Link to="/employer-portal">{t.nav.employer}</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
