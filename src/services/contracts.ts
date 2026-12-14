
import { BrowserProvider, Contract } from "ethers";

export const SEPOLIA_CHAIN_ID = 11155111;

export const ISSUER_REGISTRY_ADDRESS =
  "0x2371fBe6a3Ba3E09bbFF0D9B85DF1d2B17013bAA";

export const DIPLOMA_REGISTRY_ADDRESS =
  "0x228A261267faCc1314f44DDA6ff179eCEA90Feb7";

const diplomaAbi = [
  "function verifyDiploma(bytes32 hash) view returns (bool exists, address issuer, uint64 issuedAt, bool revoked)",
  "function issuerRegistry() view returns (address)",
];

const issuerAbi = [
  "function isTrustedIssuer(address issuer) view returns (bool)",
  "function getIssuerName(address issuer) view returns (string)",
];

export async function getDiplomaRegistry() {
  if (!window.ethereum) {
    throw new Error("MetaMask not detected");
  }

  const provider = new BrowserProvider(window.ethereum);
  const network = await provider.getNetwork();

  if (network.chainId !== BigInt(SEPOLIA_CHAIN_ID)) {
    throw new Error("Please connect MetaMask to Sepolia");
  }

  return new Contract(DIPLOMA_REGISTRY_ADDRESS, diplomaAbi, provider);
}

export async function getIssuerRegistry() {
  const diplomaRegistry = await getDiplomaRegistry();
  const issuerAddress = await diplomaRegistry.issuerRegistry();

  return new Contract(issuerAddress, issuerAbi, diplomaRegistry.runner);
}

export async function checkContractConnection() {
  const diplomaRegistry = await getDiplomaRegistry();
  const connectedIssuerAddress = await diplomaRegistry.issuerRegistry();

  return {
    diplomaRegistry: DIPLOMA_REGISTRY_ADDRESS,
    issuerRegistry: connectedIssuerAddress,
    connectionCorrect:
      connectedIssuerAddress.toLowerCase() ===
      ISSUER_REGISTRY_ADDRESS.toLowerCase(),
  };
}
