export const REPO_FULL_NAME = "cloud-itonami/app-itonami-legal-aid-wasm-guest" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-legal-aid-wasm-guest-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chigirilegalaidguest" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiLegalAidWasmGuest" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chigiri Legal Aid Intake Ontology" as const;
export const ONTOLOGY_SUMMARY = "Constitutional-gated legal-aid intake domain where a WASM guest component routes and asserts legal aid matters into the kotoba EAVT graph under jurisdictional and compensation constraints." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "chigiriLegalAidGuestToRepositoryAnchor",
    "fromObject": "IntakeRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "chigiriLegalAidGuestToCanonicalParent",
    "fromObject": "IntakeRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/chigiri-legal-aid-guest-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IntakeRequest": "entityId",
  "LegalAidMatter": "entityId",
  "JurisdictionPolicy": "entityId",
  "SupervisingAttorney": "entityId",
  "WasmGuestComponent": "entityId",
  "ConstitutionalGate": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assert-legal-aid-matter": {
    "objectType": "LegalAidMatter",
    "primaryKey": "entityId"
  },
  "evaluate-intake-request": {
    "objectType": "IntakeRequest",
    "primaryKey": "entityId"
  },
  "update-jurisdiction-policy": {
    "objectType": "JurisdictionPolicy",
    "primaryKey": "entityId"
  },
  "verify-attorney-jurisdiction": {
    "objectType": "SupervisingAttorney",
    "primaryKey": "entityId"
  },
  "build-wasm-guest-component": {
    "objectType": "WasmGuestComponent",
    "primaryKey": "entityId"
  },
  "enforce-constitutional-gate": {
    "objectType": "ConstitutionalGate",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
