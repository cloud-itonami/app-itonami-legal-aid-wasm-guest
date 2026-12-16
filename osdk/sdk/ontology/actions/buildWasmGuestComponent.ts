import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace buildWasmGuestComponent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binarySizeBytes: {
      displayName: 'BinarySizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    buildProfile: {
      displayName: 'BuildProfile';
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
    componentName: {
      displayName: 'ComponentName';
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
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    targetTriple: {
      displayName: 'TargetTriple';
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
  };

  /**
   * Trigger a cargo-component build for the WASM guest targeting wasm32-wasip2 and record the resulting binary metadata.
   */
  export interface Params {
    readonly binarySizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly buildProfile: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly componentName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetTriple: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger a cargo-component build for the WASM guest targeting wasm32-wasip2 and record the resulting binary metadata.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: buildWasmGuestComponent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<buildWasmGuestComponent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger a cargo-component build for the WASM guest targeting wasm32-wasip2 and record the resulting binary metadata.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [binarySizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} buildProfile
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} componentName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetTriple
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface buildWasmGuestComponent extends ActionDefinition<buildWasmGuestComponent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'buildWasmGuestComponent';
    description: 'Trigger a cargo-component build for the WASM guest targeting wasm32-wasip2 and record the resulting binary metadata.';
    displayName: 'Build WASM Guest Component';
    modifiedEntities: {
      WasmGuestComponent: {
        created: true;
        modified: false;
      };
    };
    parameters: buildWasmGuestComponent.ParamsDefinition;
    rid: 'ri.action.build-wasm-guest-component';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'build-wasm-guest-component';

    signatures: buildWasmGuestComponent.Signatures;
  };
  apiName: 'buildWasmGuestComponent';
  type: 'action';
  unsanitizedApiName: 'build-wasm-guest-component';
  osdkMetadata: typeof $osdkMetadata;
}

export const buildWasmGuestComponent: buildWasmGuestComponent = {
  apiName: 'buildWasmGuestComponent',
  type: 'action',
  unsanitizedApiName: 'build-wasm-guest-component',
  osdkMetadata: $osdkMetadata,
};
