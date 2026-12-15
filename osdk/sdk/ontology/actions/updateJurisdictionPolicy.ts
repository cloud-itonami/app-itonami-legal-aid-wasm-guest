import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateJurisdictionPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matterId: {
      displayName: 'MatterId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    policyId: {
      displayName: 'PolicyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyStatus: {
      displayName: 'PolicyStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresVerification: {
      displayName: 'RequiresVerification';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Change the policy status of a jurisdiction between enabled, verify-required, or disabled.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly policyId: ActionParam.PrimitiveType<'string'>;

    readonly policyStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiresVerification: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Change the policy status of a jurisdiction between enabled, verify-required, or disabled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateJurisdictionPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateJurisdictionPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Change the policy status of a jurisdiction between enabled, verify-required, or disabled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} [matterId]
 * @param {ActionParam.PrimitiveType<"string">} policyId
 * @param {ActionParam.PrimitiveType<"string">} policyStatus
 * @param {ActionParam.PrimitiveType<"boolean">} requiresVerification
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateJurisdictionPolicy extends ActionDefinition<updateJurisdictionPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateJurisdictionPolicy';
    description: 'Change the policy status of a jurisdiction between enabled, verify-required, or disabled.';
    displayName: 'Update Jurisdiction Policy';
    modifiedEntities: {
      JurisdictionPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateJurisdictionPolicy.ParamsDefinition;
    rid: 'ri.action.update-jurisdiction-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-jurisdiction-policy';

    signatures: updateJurisdictionPolicy.Signatures;
  };
  apiName: 'updateJurisdictionPolicy';
  type: 'action';
  unsanitizedApiName: 'update-jurisdiction-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateJurisdictionPolicy: updateJurisdictionPolicy = {
  apiName: 'updateJurisdictionPolicy',
  type: 'action',
  unsanitizedApiName: 'update-jurisdiction-policy',
  osdkMetadata: $osdkMetadata,
};
