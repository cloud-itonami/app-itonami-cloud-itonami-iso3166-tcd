import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateProcurementProcedure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyId: {
      displayName: 'BodyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractingAuthority: {
      displayName: 'ContractingAuthority';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    estimatedValue: {
      displayName: 'EstimatedValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    procedureId: {
      displayName: 'ProcedureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    procedureType: {
      displayName: 'ProcedureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    publicationDate: {
      displayName: 'PublicationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submissionDeadline: {
      displayName: 'SubmissionDeadline';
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
   * Open a new public-sector procurement procedure under the Code des Marchés Publics, setting publication date and submission deadline.
   */
  export interface Params {
    readonly bodyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly estimatedValue: ActionParam.PrimitiveType<'double'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly procedureId: ActionParam.PrimitiveType<'string'>;

    readonly procedureType: ActionParam.PrimitiveType<'string'>;

    readonly publicationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submissionDeadline?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Open a new public-sector procurement procedure under the Code des Marchés Publics, setting publication date and submission deadline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateProcurementProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateProcurementProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Open a new public-sector procurement procedure under the Code des Marchés Publics, setting publication date and submission deadline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bodyId]
 * @param {ActionParam.PrimitiveType<"string">} contractingAuthority
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"double">} estimatedValue
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} procedureId
 * @param {ActionParam.PrimitiveType<"string">} procedureType
 * @param {ActionParam.PrimitiveType<"timestamp">} [publicationDate]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submissionDeadline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateProcurementProcedure extends ActionDefinition<initiateProcurementProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateProcurementProcedure';
    description: 'Open a new public-sector procurement procedure under the Code des Marchés Publics, setting publication date and submission deadline.';
    displayName: 'Initiate Procurement Procedure';
    modifiedEntities: {
      ProcurementProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateProcurementProcedure.ParamsDefinition;
    rid: 'ri.action.initiate-procurement-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-procurement-procedure';

    signatures: initiateProcurementProcedure.Signatures;
  };
  apiName: 'initiateProcurementProcedure';
  type: 'action';
  unsanitizedApiName: 'initiate-procurement-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateProcurementProcedure: initiateProcurementProcedure = {
  apiName: 'initiateProcurementProcedure',
  type: 'action',
  unsanitizedApiName: 'initiate-procurement-procedure',
  osdkMetadata: $osdkMetadata,
};
