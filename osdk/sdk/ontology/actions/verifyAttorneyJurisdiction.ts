import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAttorneyJurisdiction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeMatterCount: {
      displayName: 'ActiveMatterCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    attorneyName: {
      displayName: 'AttorneyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseJurisdiction: {
      displayName: 'LicenseJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Verify that the attorney's license jurisdiction matches the matter jurisdiction and that the jurisdiction is enabled.
   */
  export interface Params {
    readonly activeMatterCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly attorneyName: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify that the attorney's license jurisdiction matches the matter jurisdiction and that the jurisdiction is enabled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAttorneyJurisdiction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAttorneyJurisdiction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify that the attorney's license jurisdiction matches the matter jurisdiction and that the jurisdiction is enabled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activeMatterCount]
 * @param {ActionParam.PrimitiveType<"string">} attorneyName
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAttorneyJurisdiction extends ActionDefinition<verifyAttorneyJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttorneyJurisdiction';
    description: "Verify that the attorney's license jurisdiction matches the matter jurisdiction and that the jurisdiction is enabled.";
    displayName: 'Verify Attorney Jurisdiction';
    modifiedEntities: {
      SupervisingAttorney: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAttorneyJurisdiction.ParamsDefinition;
    rid: 'ri.action.verify-attorney-jurisdiction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-attorney-jurisdiction';

    signatures: verifyAttorneyJurisdiction.Signatures;
  };
  apiName: 'verifyAttorneyJurisdiction';
  type: 'action';
  unsanitizedApiName: 'verify-attorney-jurisdiction';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAttorneyJurisdiction: verifyAttorneyJurisdiction = {
  apiName: 'verifyAttorneyJurisdiction',
  type: 'action',
  unsanitizedApiName: 'verify-attorney-jurisdiction',
  osdkMetadata: $osdkMetadata,
};
