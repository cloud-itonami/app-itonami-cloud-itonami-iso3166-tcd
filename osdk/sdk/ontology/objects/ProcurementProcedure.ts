import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { BiddershoEntity } from './BiddershoEntity.js';
import type { RegulatoryBody } from './RegulatoryBody.js';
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

export namespace ProcurementProcedure {
  export type PropertyKeys =
    | 'bodyId'
    | 'contractingAuthority'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValue'
    | 'executionMode'
    | 'governanceStatus'
    | 'procedureId'
    | 'procedureType'
    | 'publicationDate'
    | 'status'
    | 'submissionDeadline'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly overseeingBody: $SingleLinkAccessor<RegulatoryBody>;
    readonly procedure: $SingleLinkAccessor<BiddershoEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BodyId'
     */
    readonly bodyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractingAuthority'
     */
    readonly contractingAuthority: $PropType['string'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedValue'
     */
    readonly estimatedValue: $PropType['double'] | undefined;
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
     *   display name: 'ProcedureId'
     */
    readonly procedureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProcedureType'
     */
    readonly procedureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublicationDate'
     */
    readonly publicationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubmissionDeadline'
     */
    readonly submissionDeadline: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ProcurementProcedure, ProcurementProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementProcedure.Props = keyof ProcurementProcedure.Props,
  > = $Osdk.Instance<ProcurementProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ProcurementProcedure.Props = keyof ProcurementProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ProcurementProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ProcurementProcedure';
  primaryKeyApiName: 'procedureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ProcurementProcedure.ObjectSet;
    props: ProcurementProcedure.Props;
    linksType: ProcurementProcedure.Links;
    strictProps: ProcurementProcedure.StrictProps;
    requiredProps: 'procedureId';
    apiName: 'ProcurementProcedure';
    description: 'A public-sector procurement procedure (tender, consultation, negotiated) governed by the Code des Marchés Publics (Décret N°2130/PR/2020).';
    displayName: 'Procurement Procedure';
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
      overseeingBody: $ObjectMetadata.Link<RegulatoryBody, false>;
      procedure: $ObjectMetadata.Link<BiddershoEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'procedureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BodyId'
       */
      bodyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractingAuthority'
       */
      contractingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedValue'
       */
      estimatedValue: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ProcedureId'
       */
      procedureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureType'
       */
      procedureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublicationDate'
       */
      publicationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubmissionDeadline'
       */
      submissionDeadline: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.ProcurementProcedure';
    status: 'ACTIVE';
    titleProperty: 'procedureId';
    type: 'object';
    visibility: undefined;
  };
}

export const ProcurementProcedure = {
  type: 'object',
  apiName: 'ProcurementProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procedureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ProcurementProcedure',
  },
} satisfies ProcurementProcedure & { internalDoNotUseMetadata: { rid: string } } as ProcurementProcedure;
