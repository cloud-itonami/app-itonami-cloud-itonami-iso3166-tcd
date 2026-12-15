import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateBidPreference {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dgiTaxId: {
      displayName: 'DgiTaxId';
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
    genderClassification: {
      displayName: 'GenderClassification';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incorporationDate: {
      displayName: 'IncorporationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    legalForm: {
      displayName: 'LegalForm';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nationality: {
      displayName: 'Nationality';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rccmRegistrationNumber: {
      displayName: 'RccmRegistrationNumber';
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
   * Assess whether a bidder entity qualifies for national or gender preference under Art.80/81 of the Code des Marchés Publics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dgiTaxId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genderClassification?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly incorporationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly legalForm: ActionParam.PrimitiveType<'string'>;

    readonly nationality?: ActionParam.PrimitiveType<'string'> | null;

    readonly rccmRegistrationNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assess whether a bidder entity qualifies for national or gender preference under Art.80/81 of the Code des Marchés Publics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateBidPreference.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateBidPreference.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assess whether a bidder entity qualifies for national or gender preference under Art.80/81 of the Code des Marchés Publics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dgiTaxId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [genderClassification]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [incorporationDate]
 * @param {ActionParam.PrimitiveType<"string">} legalForm
 * @param {ActionParam.PrimitiveType<"string">} [nationality]
 * @param {ActionParam.PrimitiveType<"string">} rccmRegistrationNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateBidPreference extends ActionDefinition<evaluateBidPreference.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateBidPreference';
    description: 'Assess whether a bidder entity qualifies for national or gender preference under Art.80/81 of the Code des Marchés Publics.';
    displayName: 'Evaluate Bid Preference';
    modifiedEntities: {
      BiddershoEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateBidPreference.ParamsDefinition;
    rid: 'ri.action.evaluate-bid-preference';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-bid-preference';

    signatures: evaluateBidPreference.Signatures;
  };
  apiName: 'evaluateBidPreference';
  type: 'action';
  unsanitizedApiName: 'evaluate-bid-preference';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateBidPreference: evaluateBidPreference = {
  apiName: 'evaluateBidPreference',
  type: 'action',
  unsanitizedApiName: 'evaluate-bid-preference',
  osdkMetadata: $osdkMetadata,
};
