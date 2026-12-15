export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-aid-wasm-guest" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-aid-wasm-guest-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chigirilegalaidintake" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalAidWasmGuest" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chigiri Legal-Aid Intake Ontology" as const;
export const ONTOLOGY_SUMMARY = "Constitutional-gated legal-aid intake domain where a WASM guest component routes matters and asserts quads into the kotoba EAVT graph under gates G14/G15/G16." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chigiri-legal-aid-intake-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalAidMatter": "matterId",
  "IntakeRequest": "requestId",
  "SupervisingAttorney": "attorneyId",
  "JurisdictionPolicy": "policyId",
  "ConstitutionalGate": "gateId",
  "WasmGuestComponent": "componentId"
} as const;
export const ACTION_BINDINGS = {
  "assert-legal-aid-matter": {
    "objectType": "LegalAidMatter",
    "primaryKey": "matterId"
  },
  "evaluate-intake-request": {
    "objectType": "IntakeRequest",
    "primaryKey": "requestId"
  },
  "verify-attorney-jurisdiction": {
    "objectType": "SupervisingAttorney",
    "primaryKey": "attorneyId"
  },
  "update-jurisdiction-policy": {
    "objectType": "JurisdictionPolicy",
    "primaryKey": "policyId"
  },
  "build-wasm-guest-component": {
    "objectType": "WasmGuestComponent",
    "primaryKey": "componentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
