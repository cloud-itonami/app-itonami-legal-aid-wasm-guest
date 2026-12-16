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
    assertedAt: {
      displayName: 'AssertedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    assignedAttorneyId: {
      displayName: 'AssignedAttorneyId';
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
    matterTitle: {
      displayName: 'MatterTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterType: {
      displayName: 'MatterType';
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
    priorityScore: {
      displayName: 'PriorityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Assert a legal aid matter quad into the kotoba EAVT graph after all constitutional gates (G14/G15/G16) have passed.
   */
  export interface Params {
    readonly assertedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly assignedAttorneyId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly matterType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly priorityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assert a legal aid matter quad into the kotoba EAVT graph after all constitutional gates (G14/G15/G16) have passed.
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
 * Assert a legal aid matter quad into the kotoba EAVT graph after all constitutional gates (G14/G15/G16) have passed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assertedAt]
 * @param {ActionParam.PrimitiveType<"string">} assignedAttorneyId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"string">} matterType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [priorityScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assertLegalAidMatter extends ActionDefinition<assertLegalAidMatter.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assertLegalAidMatter';
    description: 'Assert a legal aid matter quad into the kotoba EAVT graph after all constitutional gates (G14/G15/G16) have passed.';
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
