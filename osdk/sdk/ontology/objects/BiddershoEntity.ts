import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProcurementProcedure } from './ProcurementProcedure.js';
import type { CompliancePhase } from './CompliancePhase.js';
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

export namespace BiddershoEntity {
  export type PropertyKeys =
    | 'createdAt'
    | 'dgiTaxId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'genderClassification'
    | 'governanceStatus'
    | 'incorporationDate'
    | 'legalForm'
    | 'nationality'
    | 'rccmRegistrationNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly compliancePhases: CompliancePhase.ObjectSet;
    readonly participatingBidders: ProcurementProcedure.ObjectSet;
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
     *   display name: 'DgiTaxId'
     */
    readonly dgiTaxId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GenderClassification'
     */
    readonly genderClassification: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncorporationDate'
     */
    readonly incorporationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalForm'
     */
    readonly legalForm: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Nationality'
     */
    readonly nationality: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RccmRegistrationNumber'
     */
    readonly rccmRegistrationNumber: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<BiddershoEntity, BiddershoEntity.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BiddershoEntity.Props = keyof BiddershoEntity.Props,
  > = $Osdk.Instance<BiddershoEntity, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BiddershoEntity.Props = keyof BiddershoEntity.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BiddershoEntity extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BiddershoEntity';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BiddershoEntity.ObjectSet;
    props: BiddershoEntity.Props;
    linksType: BiddershoEntity.Links;
    strictProps: BiddershoEntity.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BiddershoEntity';
    description: 'A legal person or natural person registered under RCCM (OHADA AUDCG) and DGI tax registration, eligible to participate in public tenders in Chad.';
    displayName: 'Bidder Entity';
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
      compliancePhases: $ObjectMetadata.Link<CompliancePhase, true>;
      participatingBidders: $ObjectMetadata.Link<ProcurementProcedure, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'DgiTaxId'
       */
      dgiTaxId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GenderClassification'
       */
      genderClassification: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncorporationDate'
       */
      incorporationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalForm'
       */
      legalForm: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Nationality'
       */
      nationality: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RccmRegistrationNumber'
       */
      rccmRegistrationNumber: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.BiddershoEntity';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BiddershoEntity = {
  type: 'object',
  apiName: 'BiddershoEntity',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BiddershoEntity',
  },
} satisfies BiddershoEntity & { internalDoNotUseMetadata: { rid: string } } as BiddershoEntity;
