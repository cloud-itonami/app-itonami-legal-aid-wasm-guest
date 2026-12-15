import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateIntakeRequest {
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
    guestIdentity: {
      displayName: 'GuestIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasCompensationOffer: {
      displayName: 'HasCompensationOffer';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterDescription: {
      displayName: 'MatterDescription';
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
    requestedJurisdiction: {
      displayName: 'RequestedJurisdiction';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Run the evaluate_intake function to check constitutional gates G14, G15, and G16 against the request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guestIdentity: ActionParam.PrimitiveType<'string'>;

    readonly hasCompensationOffer?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterDescription: ActionParam.PrimitiveType<'string'>;

    readonly matterId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedJurisdiction: ActionParam.PrimitiveType<'string'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the evaluate_intake function to check constitutional gates G14, G15, and G16 against the request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateIntakeRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateIntakeRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the evaluate_intake function to check constitutional gates G14, G15, and G16 against the request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guestIdentity
 * @param {ActionParam.PrimitiveType<"boolean">} [hasCompensationOffer]
 * @param {ActionParam.PrimitiveType<"string">} matterDescription
 * @param {ActionParam.PrimitiveType<"string">} [matterId]
 * @param {ActionParam.PrimitiveType<"string">} requestedJurisdiction
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateIntakeRequest extends ActionDefinition<evaluateIntakeRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateIntakeRequest';
    description: 'Run the evaluate_intake function to check constitutional gates G14, G15, and G16 against the request.';
    displayName: 'Evaluate Intake Request';
    modifiedEntities: {
      IntakeRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateIntakeRequest.ParamsDefinition;
    rid: 'ri.action.evaluate-intake-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-intake-request';

    signatures: evaluateIntakeRequest.Signatures;
  };
  apiName: 'evaluateIntakeRequest';
  type: 'action';
  unsanitizedApiName: 'evaluate-intake-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateIntakeRequest: evaluateIntakeRequest = {
  apiName: 'evaluateIntakeRequest',
  type: 'action',
  unsanitizedApiName: 'evaluate-intake-request',
  osdkMetadata: $osdkMetadata,
};
