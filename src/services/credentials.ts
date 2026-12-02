import { mockCredentials, mockRegistry } from "@/data/mockCredentials";
import type { RegistryStatus, VerifiableCredential } from "@/types/credential";

export interface HeldCredential {
  credential: VerifiableCredential;
  status: RegistryStatus;
}

/** Boundary for loading a holder's credentials. Swap for a REST client later. */
export interface CredentialRepository {
  listForHolder(did: string): Promise<HeldCredential[]>;
}

export const demoCredentialRepository: CredentialRepository = {
  async listForHolder(did) {
    return mockCredentials
      .filter((c) => c.credentialSubject.id === did)
      .map((credential) => ({
        credential,
        status: mockRegistry[credential.id]?.status ?? "active",
      }));
  },
};

export const credentialRepository: CredentialRepository = demoCredentialRepository;
