import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-legal-aid-wasm-guest under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalAidMatter = defineObject({
  apiName: "LegalAidMatter",
  displayName: "Legal Aid Matter",
  pluralDisplayName: "Legal Aid Matters",
  description: "A legal-aid matter asserted as a quad into the kotoba EAVT graph upon a valid intake.",
  primaryKeyPropertyApiName: "matterId",
  titlePropertyApiName: "matterId",
  implementsInterfaces: interfaceMapping,
  properties: {
    matterId: str(),
    matterType: str(),
    jurisdictionCode: str(),
    intakeTimestamp: ts(),
    zeroCompensationConfirmed: bool(),
    matterStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntakeRequest = defineObject({
  apiName: "IntakeRequest",
  displayName: "Intake Request",
  pluralDisplayName: "Intake Requests",
  description: "An incoming guest request evaluated by the WASM component's evaluate_intake function.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    guestIdentity: str(),
    matterDescription: str(),
    requestedJurisdiction: str(),
    submittedAt: ts(),
    hasCompensationOffer: bool(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisingAttorney = defineObject({
  apiName: "SupervisingAttorney",
  displayName: "Supervising Attorney",
  pluralDisplayName: "Supervising Attorneys",
  description: "An in-jurisdiction attorney required by gate G16 to supervise the legal-aid matter.",
  primaryKeyPropertyApiName: "attorneyId",
  titlePropertyApiName: "attorneyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attorneyId: str(),
    licenseNumber: str(),
    licenseJurisdiction: str(),
    isVerified: bool(),
    enrolledAt: ts(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionPolicy = defineObject({
  apiName: "JurisdictionPolicy",
  displayName: "Jurisdiction Policy",
  pluralDisplayName: "Jurisdiction Policys",
  description: "Policy record governing whether a jurisdiction is enabled or verify-required for legal-aid intake.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    jurisdictionCode: str(),
    policyStatus: str(),
    requiresVerification: bool(),
    lastUpdated: ts(),
    matterId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstitutionalGate = defineObject({
  apiName: "ConstitutionalGate",
  displayName: "Constitutional Gate",
  pluralDisplayName: "Constitutional Gates",
  description: "A constitutional gate (G14, G15, G16) enforced in WASM during intake evaluation.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateDescription: str(),
    isEnforced: bool(),
    adrReference: str(),
    enforcementSince: ts(),
    requestId: str(),
    componentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmGuestComponent = defineObject({
  apiName: "WasmGuestComponent",
  displayName: "WASM Guest Component",
  pluralDisplayName: "WASM Guest Components",
  description: "The kotoba WASM Component guest artifact that runs inside the kotoba node under WasmExecutor.",
  primaryKeyPropertyApiName: "componentId",
  titlePropertyApiName: "componentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    componentId: str(),
    componentName: str(),
    targetWorld: str(),
    buildTarget: str(),
    artifactSizeBytes: int(),
    lastBuiltAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMatterHasIntakeRequest = defineLink({
  apiName: "matterHasIntakeRequest",
  one: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "intakeRequests",
      displayName: "intakeRequests",
      pluralDisplayName: "intakeRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRequest,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkMatterSupervisedByAttorney = defineLink({
  apiName: "matterSupervisedByAttorney",
  one: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "supervisingAttorneys",
      displayName: "supervisingAttorneys",
      pluralDisplayName: "supervisingAttorneys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupervisingAttorney,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkMatterGovernedByJurisdictionPolicy = defineLink({
  apiName: "matterGovernedByJurisdictionPolicy",
  one: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "jurisdictionPolicies",
      displayName: "jurisdictionPolicies",
      pluralDisplayName: "jurisdictionPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "matter",
      displayName: "matter",
      pluralDisplayName: "matter",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "matterId",
});

export const linkIntakeRequestEvaluatedByGate = defineLink({
  apiName: "intakeRequestEvaluatedByGate",
  one: {
    object: objIntakeRequest,
    metadata: {
      apiName: "evaluatingGates",
      displayName: "evaluatingGates",
      pluralDisplayName: "evaluatingGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstitutionalGate,
    metadata: {
      apiName: "intakeRequest",
      displayName: "intakeRequest",
      pluralDisplayName: "intakeRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkGuestComponentEnforcesGate = defineLink({
  apiName: "guestComponentEnforcesGate",
  one: {
    object: objWasmGuestComponent,
    metadata: {
      apiName: "enforcedGates",
      displayName: "enforcedGates",
      pluralDisplayName: "enforcedGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConstitutionalGate,
    metadata: {
      apiName: "guestComponent",
      displayName: "guestComponent",
      pluralDisplayName: "guestComponent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "componentId",
});

export const actionAssertLegalAidMatter = defineCreateObjectAction({
  objectType: objLegalAidMatter,
  apiName: "assert-legal-aid-matter",
  displayName: "Assert Legal Aid Matter",
  description: "Assert a legalAidMatter quad into the kotoba EAVT graph via the KQE host ABI upon a valid intake.",
  status: "active",
  parameterConfiguration: {
    matterId: reqStr(),
    matterType: reqStr(),
    jurisdictionCode: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateIntakeRequest = defineCreateObjectAction({
  objectType: objIntakeRequest,
  apiName: "evaluate-intake-request",
  displayName: "Evaluate Intake Request",
  description: "Run the evaluate_intake function to check constitutional gates G14, G15, and G16 against the request.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    guestIdentity: reqStr(),
    matterDescription: reqStr(),
    requestedJurisdiction: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttorneyJurisdiction = defineCreateObjectAction({
  objectType: objSupervisingAttorney,
  apiName: "verify-attorney-jurisdiction",
  displayName: "Verify Attorney Jurisdiction",
  description: "Confirm that the supervising attorney's license jurisdiction matches the matter's jurisdiction and is enabled.",
  status: "active",
  parameterConfiguration: {
    attorneyId: reqStr(),
    licenseNumber: reqStr(),
    licenseJurisdiction: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateJurisdictionPolicy = defineCreateObjectAction({
  objectType: objJurisdictionPolicy,
  apiName: "update-jurisdiction-policy",
  displayName: "Update Jurisdiction Policy",
  description: "Change the policy status of a jurisdiction between enabled, verify-required, or disabled.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    jurisdictionCode: reqStr(),
    policyStatus: reqStr(),
    requiresVerification: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBuildWasmGuestComponent = defineCreateObjectAction({
  objectType: objWasmGuestComponent,
  apiName: "build-wasm-guest-component",
  displayName: "Build WASM Guest Component",
  description: "Trigger a cargo-component build for the guest targeting wasm32-wasip2 with the kotoba-node world.",
  status: "active",
  parameterConfiguration: {
    componentId: reqStr(),
    componentName: reqStr(),
    targetWorld: reqStr(),
    buildTarget: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
