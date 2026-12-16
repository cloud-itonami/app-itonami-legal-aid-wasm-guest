import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIntakeRequest = defineObject({
  apiName: "IntakeRequest",
  displayName: "Intake Request",
  pluralDisplayName: "Intake Requests",
  description: "A free legal-aid intake submission evaluated by the WASM guest component against constitutional gates G14/G15/G16.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requesterName: str(),
    matterDescription: str(),
    jurisdictionCode: str(),
    zeroCompensation: bool(),
    submittedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalAidMatter = defineObject({
  apiName: "LegalAidMatter",
  displayName: "Legal Aid Matter",
  pluralDisplayName: "Legal Aid Matters",
  description: "An asserted legal aid matter quad in the kotoba EAVT graph, created only after all constitutional gates pass.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    matterTitle: str(),
    matterType: str(),
    assignedAttorneyId: str(),
    status: str(),
    assertedAt: ts(),
    priorityScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionPolicy = defineObject({
  apiName: "JurisdictionPolicy",
  displayName: "Jurisdiction Policy",
  pluralDisplayName: "Jurisdiction Policys",
  description: "Policy record governing whether a jurisdiction is enabled for legal aid intake, including verification requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    isEnabled: bool(),
    verificationRequired: bool(),
    policyVersion: str(),
    lastUpdated: ts(),
    maxMatterCapacity: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupervisingAttorney = defineObject({
  apiName: "SupervisingAttorney",
  displayName: "Supervising Attorney",
  pluralDisplayName: "Supervising Attorneys",
  description: "A licensed attorney who supervises legal aid matters within a jurisdiction, required by gate G16.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attorneyName: str(),
    licenseNumber: str(),
    licenseJurisdiction: str(),
    isVerified: bool(),
    activeMatterCount: int(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmGuestComponent = defineObject({
  apiName: "WasmGuestComponent",
  displayName: "WASM Guest Component",
  pluralDisplayName: "WASM Guest Components",
  description: "A kotoba WASM Component (wasm32-wasip2) that runs inside the kotoba node, enforcing constitutional gates and asserting legal aid matters via the KQE host ABI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    componentName: str(),
    targetTriple: str(),
    buildProfile: str(),
    binarySizeBytes: int(),
    isDeployed: bool(),
    deployedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConstitutionalGate = defineObject({
  apiName: "ConstitutionalGate",
  displayName: "Constitutional Gate",
  pluralDisplayName: "Constitutional Gates",
  description: "A named constitutional gate (G14, G15, G16) enforced in WASM during intake evaluation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateCode: str(),
    gateDescription: str(),
    isEnforced: bool(),
    adrReference: str(),
    enforcementOrder: int(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeRequestEvaluatesMatter = defineLink({
  apiName: "intakeRequestEvaluatesMatter",
  one: {
    object: objIntakeRequest,
    metadata: {
      apiName: "evaluatedMatters",
      displayName: "evaluatedMatters",
      pluralDisplayName: "evaluatedMatters",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "sourceRequests",
      displayName: "sourceRequests",
      pluralDisplayName: "sourceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatterAssignedToAttorney = defineLink({
  apiName: "matterAssignedToAttorney",
  one: {
    object: objLegalAidMatter,
    metadata: {
      apiName: "assignedAttorneys",
      displayName: "assignedAttorneys",
      pluralDisplayName: "assignedAttorneys",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupervisingAttorney,
    metadata: {
      apiName: "supervisedMatters",
      displayName: "supervisedMatters",
      pluralDisplayName: "supervisedMatters",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttorneyLicensedInJurisdiction = defineLink({
  apiName: "attorneyLicensedInJurisdiction",
  one: {
    object: objSupervisingAttorney,
    metadata: {
      apiName: "licensedJurisdictions",
      displayName: "licensedJurisdictions",
      pluralDisplayName: "licensedJurisdictions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "licensedAttorneys",
      displayName: "licensedAttorneys",
      pluralDisplayName: "licensedAttorneys",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "enforcingComponents",
      displayName: "enforcingComponents",
      pluralDisplayName: "enforcingComponents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJurisdictionPolicyGovernsIntake = defineLink({
  apiName: "jurisdictionPolicyGovernsIntake",
  one: {
    object: objJurisdictionPolicy,
    metadata: {
      apiName: "governedRequests",
      displayName: "governedRequests",
      pluralDisplayName: "governedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRequest,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "chigiriLegalAidGuestToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "chigiriLegalAidGuestGovernedRecords",
      displayName: "chigiriLegalAidGuestGovernedRecords",
      pluralDisplayName: "chigiriLegalAidGuestGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRequest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "chigiriLegalAidGuestToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "chigiriLegalAidGuestDomainItems",
      displayName: "chigiriLegalAidGuestDomainItems",
      pluralDisplayName: "chigiriLegalAidGuestDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntakeRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAssertLegalAidMatter = defineCreateObjectAction({
  objectType: objLegalAidMatter,
  apiName: "assert-legal-aid-matter",
  displayName: "Assert Legal Aid Matter",
  description: "Assert a legal aid matter quad into the kotoba EAVT graph after all constitutional gates (G14/G15/G16) have passed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    matterTitle: reqStr(),
    matterType: reqStr(),
    assignedAttorneyId: reqStr(),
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
  description: "Run the WASM guest component's evaluate_intake function against an intake request, enforcing constitutional gates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requesterName: reqStr(),
    matterDescription: reqStr(),
    jurisdictionCode: reqStr(),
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
  description: "Update the enabled/verification-required status and capacity for a jurisdiction policy record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    isEnabled: reqBool(),
    verificationRequired: reqBool(),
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
  description: "Verify that the attorney's license jurisdiction matches the matter jurisdiction and that the jurisdiction is enabled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attorneyName: reqStr(),
    licenseNumber: reqStr(),
    licenseJurisdiction: reqStr(),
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
  description: "Trigger a cargo-component build for the WASM guest targeting wasm32-wasip2 and record the resulting binary metadata.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    componentName: reqStr(),
    targetTriple: reqStr(),
    buildProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnforceConstitutionalGate = defineCreateObjectAction({
  objectType: objConstitutionalGate,
  apiName: "enforce-constitutional-gate",
  displayName: "Enforce Constitutional Gate",
  description: "Toggle enforcement status of a constitutional gate and record the last evaluation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateCode: reqStr(),
    gateDescription: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
