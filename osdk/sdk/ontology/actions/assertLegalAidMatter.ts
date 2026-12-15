import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assertLegalAidMatter {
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterId: {
      displayName: 'MatterId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterStatus: {
      displayName: 'MatterStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    matterType: {
      displayName: 'MatterType';
      multiplicity: false;
      nullable: false;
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
    zeroCompensationConfirmed: {
      displayName: 'ZeroCompensationConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Assert a legalAidMatter quad into the kotoba EAVT graph via the KQE host ABI upon a valid intake.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly matterId: ActionParam.PrimitiveType<'string'>;

    readonly matterStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly matterType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zeroCompensationConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assert a legalAidMatter quad into the kotoba EAVT graph via the KQE host ABI upon a valid intake.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assertLegalAidMatter.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assertLegalAidMatter.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assert a legalAidMatter quad into the kotoba EAVT graph via the KQE host ABI upon a valid intake.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} matterId
 * @param {ActionParam.PrimitiveType<"string">} [matterStatus]
 * @param {ActionParam.PrimitiveType<"string">} matterType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [zeroCompensationConfirmed]
 */
export interface assertLegalAidMatter extends ActionDefinition<assertLegalAidMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertLegalAidMatter';
    description: 'Assert a legalAidMatter quad into the kotoba EAVT graph via the KQE host ABI upon a valid intake.';
    displayName: 'Assert Legal Aid Matter';
    modifiedEntities: {
      LegalAidMatter: {
        created: true;
        modified: false;
      };
    };
    parameters: assertLegalAidMatter.ParamsDefinition;
    rid: 'ri.action.assert-legal-aid-matter';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assert-legal-aid-matter';

    signatures: assertLegalAidMatter.Signatures;
  };
  apiName: 'assertLegalAidMatter';
  type: 'action';
  unsanitizedApiName: 'assert-legal-aid-matter';
  osdkMetadata: typeof $osdkMetadata;
}

export const assertLegalAidMatter: assertLegalAidMatter = {
  apiName: 'assertLegalAidMatter',
  type: 'action',
  unsanitizedApiName: 'assert-legal-aid-matter',
  osdkMetadata: $osdkMetadata,
};
