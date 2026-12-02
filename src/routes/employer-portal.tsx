import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { ScannerPanel } from "@/components/employer/ScannerPanel";
import { UploadPanel } from "@/components/employer/UploadPanel";
import { VerificationResultView } from "@/components/employer/VerificationResultView";
import { PageHeader } from "@/components/layout/PageHeader";
import { useI18n } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { mockCredentials, unknownIssuerSample } from "@/data/mockCredentials";
import { pageMeta } from "@/lib/seo";
import { credentialVerifier, type VerificationResult } from "@/services/verification";

export const Route = createFileRoute("/employer-portal")({
  head: () => ({
    meta: pageMeta(
      "Employer Portal – DiplomaChain",
      "Upload a verifiable credential or scan a QR code to check a candidate's diploma, issuer and revocation status.",
    ),
  }),
  component: EmployerPortal,
});

function EmployerPortal() {
  const { t } = useI18n();
  const e = t.employer;
  const [raw, setRaw] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);

  const verify = async (input: string) => {
    setBusy(true);
    try {
      setResult(await credentialVerifier.verify(input));
      window.scrollTo({ top: 0 });
    } finally {
      setBusy(false);
    }
  };

  const samples = [
    { label: e.sampleValid, credential: mockCredentials[0] },
    { label: e.sampleRevoked, credential: mockCredentials[2] },
    { label: e.sampleInvalid, credential: unknownIssuerSample },
  ];

  return (
    <>
      <PageHeader eyebrow={e.eyebrow} title={e.title} subtitle={e.subtitle} />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {result ? (
          <VerificationResultView result={result} onBack={() => setResult(null)} />
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
            <UploadPanel value={raw} onChange={setRaw} onVerify={() => void verify(raw)} busy={busy} />
            <div className="space-y-8">
              <ScannerPanel />
              <section className="rounded-2xl border bg-card p-6 shadow-card">
                <h2 className="text-lg font-semibold">{e.samplesTitle}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {samples.map((s) => (
                    <Button
                      key={s.label}
                      variant="secondary"
                      onClick={() => setRaw(JSON.stringify(s.credential, null, 2))}
                    >
                      {s.label}
                    </Button>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
