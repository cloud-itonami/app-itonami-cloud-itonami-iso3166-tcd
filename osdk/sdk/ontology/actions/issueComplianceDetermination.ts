import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueComplianceDetermination {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bodyId: {
      displayName: 'BodyId';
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
    determination: {
      displayName: 'Determination';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    determinedAt: {
      displayName: 'DeterminedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    determiningBodyId: {
      displayName: 'DeterminingBodyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evidenceSummary: {
      displayName: 'EvidenceSummary';
      multiplicity: false;
      nullable: true;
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordId: {
      displayName: 'RecordId';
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
   * Record a formal compliance determination by a regulatory body for a bidder entity, including evidence summary and escalation status.
   */
  export interface Params {
    readonly bodyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly determination: ActionParam.PrimitiveType<'string'>;

    readonly determinedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly determiningBodyId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a formal compliance determination by a regulatory body for a bidder entity, including evidence summary and escalation status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueComplianceDetermination.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueComplianceDetermination.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a formal compliance determination by a regulatory body for a bidder entity, including evidence summary and escalation status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bodyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} determination
 * @param {ActionParam.PrimitiveType<"timestamp">} determinedAt
 * @param {ActionParam.PrimitiveType<"string">} determiningBodyId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [evidenceSummary]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueComplianceDetermination extends ActionDefinition<issueComplianceDetermination.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueComplianceDetermination';
    description: 'Record a formal compliance determination by a regulatory body for a bidder entity, including evidence summary and escalation status.';
    displayName: 'Issue Compliance Determination';
    modifiedEntities: {
      ComplianceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueComplianceDetermination.ParamsDefinition;
    rid: 'ri.action.issue-compliance-determination';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-compliance-determination';

    signatures: issueComplianceDetermination.Signatures;
  };
  apiName: 'issueComplianceDetermination';
  type: 'action';
  unsanitizedApiName: 'issue-compliance-determination';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueComplianceDetermination: issueComplianceDetermination = {
  apiName: 'issueComplianceDetermination',
  type: 'action',
  unsanitizedApiName: 'issue-compliance-determination',
  osdkMetadata: $osdkMetadata,
};
