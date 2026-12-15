import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ConstitutionalGate } from './ConstitutionalGate.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WasmGuestComponent {
  export type PropertyKeys =
    | 'artifactSizeBytes'
    | 'buildTarget'
    | 'componentId'
    | 'componentName'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastBuiltAt'
    | 'targetWorld'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly enforcedGates: ConstitutionalGate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArtifactSizeBytes'
     */
    readonly artifactSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BuildTarget'
     */
    readonly buildTarget: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComponentId'
     */
    readonly componentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ComponentName'
     */
    readonly componentName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastBuiltAt'
     */
    readonly lastBuiltAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetWorld'
     */
    readonly targetWorld: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WasmGuestComponent, WasmGuestComponent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmGuestComponent.Props = keyof WasmGuestComponent.Props,
  > = $Osdk.Instance<WasmGuestComponent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WasmGuestComponent.Props = keyof WasmGuestComponent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WasmGuestComponent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WasmGuestComponent';
  primaryKeyApiName: 'componentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WasmGuestComponent.ObjectSet;
    props: WasmGuestComponent.Props;
    linksType: WasmGuestComponent.Links;
    strictProps: WasmGuestComponent.StrictProps;
    requiredProps: 'componentId';
    apiName: 'WasmGuestComponent';
    description: 'The kotoba WASM Component guest artifact that runs inside the kotoba node under WasmExecutor.';
    displayName: 'WASM Guest Component';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      enforcedGates: $ObjectMetadata.Link<ConstitutionalGate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'componentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArtifactSizeBytes'
       */
      artifactSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BuildTarget'
       */
      buildTarget: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentId'
       */
      componentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComponentName'
       */
      componentName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastBuiltAt'
       */
      lastBuiltAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetWorld'
       */
      targetWorld: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WasmGuestComponent';
    status: 'ACTIVE';
    titleProperty: 'componentId';
    type: 'object';
    visibility: undefined;
  };
}

export const WasmGuestComponent = {
  type: 'object',
  apiName: 'WasmGuestComponent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'componentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WasmGuestComponent',
  },
} satisfies WasmGuestComponent & { internalDoNotUseMetadata: { rid: string } } as WasmGuestComponent;
