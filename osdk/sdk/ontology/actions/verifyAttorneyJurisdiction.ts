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
    attorneyId: {
      displayName: 'AttorneyId';
      multiplicity: false;
      nullable: false;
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
    enrolledAt: {
      displayName: 'EnrolledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
      nullable: false;
      type: 'boolean';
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
    matterId: {
      displayName: 'MatterId';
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
   * Confirm that the supervising attorney's license jurisdiction matches the matter's jurisdiction and is enabled.
   */
  export interface Params {
    readonly attorneyId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrolledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly licenseJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly matterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Confirm that the supervising attorney's license jurisdiction matches the matter's jurisdiction and is enabled.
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
 * Confirm that the supervising attorney's license jurisdiction matches the matter's jurisdiction and is enabled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attorneyId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enrolledAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} licenseJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"string">} [matterId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAttorneyJurisdiction extends ActionDefinition<verifyAttorneyJurisdiction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAttorneyJurisdiction';
    description: "Confirm that the supervising attorney's license jurisdiction matches the matter's jurisdiction and is enabled.";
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
