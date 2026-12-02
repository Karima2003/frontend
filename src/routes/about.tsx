import { createFileRoute } from "@tanstack/react-router";

import { DemoNotice } from "@/components/credentials/DemoNotice";
import { PageHeader } from "@/components/layout/PageHeader";
import { useI18n } from "@/components/providers/LanguageProvider";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: pageMeta(
      "About – DiplomaChain",
      "How DiplomaChain uses Self-Sovereign Identity, W3C DIDs, Verifiable Credentials and Ethereum to verify academic diplomas.",
    ),
  }),
  component: About,
});

function About() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <>
      <PageHeader eyebrow={a.eyebrow} title={a.title} subtitle={a.intro} />
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <section>
          <h2 className="font-display text-3xl sm:text-4xl">{a.conceptsTitle}</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {a.concepts.map((c) => (
              <article key={c.title} className="rounded-2xl border bg-card p-6 shadow-card">
                <h3 className="font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-3xl sm:text-4xl">{a.rolesTitle}</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">
            {a.roles.map((r, i) => (
              <li key={r.title} className="border-t-2 border-primary/15 pt-5">
                <span className="font-display text-3xl text-violet">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="max-w-3xl">
          <h2 className="font-display text-3xl sm:text-4xl">{a.statusTitle}</h2>
          <DemoNotice className="mt-5">{a.statusDesc}</DemoNotice>
        </section>
      </div>
    </>
  );
}
