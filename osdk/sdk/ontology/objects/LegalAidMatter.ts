import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IntakeRequest } from './IntakeRequest.js';
import type { SupervisingAttorney } from './SupervisingAttorney.js';
import type { JurisdictionPolicy } from './JurisdictionPolicy.js';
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

export namespace LegalAidMatter {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'jurisdictionCode'
    | 'matterId'
    | 'matterStatus'
    | 'matterType'
    | 'updatedAt'
    | 'validationDigest'
    | 'zeroCompensationConfirmed';

  export interface Links {
    readonly intakeRequests: IntakeRequest.ObjectSet;
    readonly jurisdictionPolicies: JurisdictionPolicy.ObjectSet;
    readonly supervisingAttorneys: SupervisingAttorney.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterId'
     */
    readonly matterId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MatterStatus'
     */
    readonly matterStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MatterType'
     */
    readonly matterType: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'ZeroCompensationConfirmed'
     */
    readonly zeroCompensationConfirmed: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LegalAidMatter, LegalAidMatter.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalAidMatter.Props = keyof LegalAidMatter.Props,
  > = $Osdk.Instance<LegalAidMatter, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalAidMatter.Props = keyof LegalAidMatter.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LegalAidMatter extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LegalAidMatter';
  primaryKeyApiName: 'matterId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LegalAidMatter.ObjectSet;
    props: LegalAidMatter.Props;
    linksType: LegalAidMatter.Links;
    strictProps: LegalAidMatter.StrictProps;
    requiredProps: 'matterId';
    apiName: 'LegalAidMatter';
    description: 'A legal-aid matter asserted as a quad into the kotoba EAVT graph upon a valid intake.';
    displayName: 'Legal Aid Matter';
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
      intakeRequests: $ObjectMetadata.Link<IntakeRequest, true>;
      jurisdictionPolicies: $ObjectMetadata.Link<JurisdictionPolicy, true>;
      supervisingAttorneys: $ObjectMetadata.Link<SupervisingAttorney, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'matterId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterId'
       */
      matterId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterStatus'
       */
      matterStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MatterType'
       */
      matterType: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'ZeroCompensationConfirmed'
       */
      zeroCompensationConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.LegalAidMatter';
    status: 'ACTIVE';
    titleProperty: 'matterId';
    type: 'object';
    visibility: undefined;
  };
}

export const LegalAidMatter = {
  type: 'object',
  apiName: 'LegalAidMatter',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'matterId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LegalAidMatter',
  },
} satisfies LegalAidMatter & { internalDoNotUseMetadata: { rid: string } } as LegalAidMatter;
