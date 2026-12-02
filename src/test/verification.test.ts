import { describe, expect, it } from "vitest";

import { mockCredentials, unknownIssuerSample } from "@/data/mockCredentials";
import { credentialVerifier } from "@/services/verification";

const stateOf = (r: Awaited<ReturnType<typeof credentialVerifier.verify>>, key: string) =>
  r.checks.find((c) => c.key === key)?.state;

describe("demo credential verifier", () => {
  it("reports VALID for an active credential from a listed issuer", async () => {
    const r = await credentialVerifier.verify(JSON.stringify(mockCredentials[0]));
    expect(r.status).toBe("VALID");
  });

  it("reports REVOKED for a credential revoked in the registry", async () => {
    const r = await credentialVerifier.verify(JSON.stringify(mockCredentials[2]));
    expect(r.status).toBe("REVOKED");
  });

  it("reports INVALID for an unlisted issuer and for malformed input", async () => {
    expect((await credentialVerifier.verify(JSON.stringify(unknownIssuerSample))).status).toBe(
      "INVALID",
    );
    expect((await credentialVerifier.verify("not json")).status).toBe("INVALID");
    expect((await credentialVerifier.verify('{"hello":"world"}')).status).toBe("INVALID");
  });

  it("never claims a signature check and always labels results as demo", async () => {
    for (const raw of [JSON.stringify(mockCredentials[0]), "not json"]) {
      const r = await credentialVerifier.verify(raw);
      expect(stateOf(r, "signature")).toBe("not_performed");
      expect(r.mode).toBe("demo");
    }
  });
});
