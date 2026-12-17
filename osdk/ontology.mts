import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBiddershoEntity = defineObject({
  apiName: "BiddershoEntity",
  displayName: "Bidder Entity",
  pluralDisplayName: "Bidder Entitys",
  description: "A legal person or natural person registered under RCCM (OHADA AUDCG) and DGI tax registration, eligible to participate in public tenders in Chad.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    rccmRegistrationNumber: str(),
    dgiTaxId: str(),
    legalForm: str(),
    incorporationDate: ts(),
    nationality: str(),
    genderClassification: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementProcedure = defineObject({
  apiName: "ProcurementProcedure",
  displayName: "Procurement Procedure",
  pluralDisplayName: "Procurement Procedures",
  description: "A public-sector procurement procedure (tender, consultation, negotiated) governed by the Code des Marchés Publics (Décret N°2130/PR/2020).",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureType: str(),
    contractingAuthority: str(),
    estimatedValue: dbl(),
    publicationDate: ts(),
    submissionDeadline: ts(),
    status: str(),
    entityId: str(),
    bodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryBody = defineObject({
  apiName: "RegulatoryBody",
  displayName: "Regulatory Body",
  pluralDisplayName: "Regulatory Bodys",
  description: "An ARMP or DGCMP institutional body responsible for market-entry compliance oversight under the Code des Marchés Publics.",
  primaryKeyPropertyApiName: "bodyId",
  titlePropertyApiName: "bodyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bodyId: str(),
    bodyType: str(),
    jurisdictionScope: str(),
    oversightLevel: str(),
    establishedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCompliancePhase = defineObject({
  apiName: "CompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A discrete phase in the market-entry compliance lifecycle for a bidder entity within a procurement procedure.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isMandatory: bool(),
    startedAt: ts(),
    completedAt: ts(),
    phaseStatus: str(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryProvision = defineObject({
  apiName: "StatutoryProvision",
  displayName: "Statutory Provision",
  pluralDisplayName: "Statutory Provisions",
  description: "A specific article or clause from the Code des Marchés Publics (Décret N°2130/PR/2020) or related OHADA instruments.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    articleNumber: str(),
    provisionTitle: str(),
    provisionText: str(),
    effectiveDate: ts(),
    isPreferenceGate: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceRecord = defineObject({
  apiName: "ComplianceRecord",
  displayName: "Compliance Record",
  pluralDisplayName: "Compliance Records",
  description: "An auditable record of a compliance determination made by a regulatory body for a bidder entity within a procurement procedure.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    determination: str(),
    determinedAt: ts(),
    determiningBodyId: str(),
    evidenceSummary: str(),
    isEscalated: bool(),
    bodyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkParticipatesInProcedure = defineLink({
  apiName: "participatesInProcedure",
  one: {
    object: objBiddershoEntity,
    metadata: {
      apiName: "participatingBidders",
      displayName: "participatingBidders",
      pluralDisplayName: "participatingBidders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "procedure",
      displayName: "procedure",
      pluralDisplayName: "procedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOverseesProcedure = defineLink({
  apiName: "overseesProcedure",
  one: {
    object: objRegulatoryBody,
    metadata: {
      apiName: "overseenProcedures",
      displayName: "overseenProcedures",
      pluralDisplayName: "overseenProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementProcedure,
    metadata: {
      apiName: "overseeingBody",
      displayName: "overseeingBody",
      pluralDisplayName: "overseeingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bodyId",
});

export const linkHasCompliancePhase = defineLink({
  apiName: "hasCompliancePhase",
  one: {
    object: objBiddershoEntity,
    metadata: {
      apiName: "compliancePhases",
      displayName: "compliancePhases",
      pluralDisplayName: "compliancePhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCompliancePhase,
    metadata: {
      apiName: "bidderEntity",
      displayName: "bidderEntity",
      pluralDisplayName: "bidderEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByProvision = defineLink({
  apiName: "governedByProvision",
  one: {
    object: objCompliancePhase,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryProvision,
    metadata: {
      apiName: "compliancePhase",
      displayName: "compliancePhase",
      pluralDisplayName: "compliancePhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkProducesComplianceRecord = defineLink({
  apiName: "producesComplianceRecord",
  one: {
    object: objRegulatoryBody,
    metadata: {
      apiName: "issuedRecords",
      displayName: "issuedRecords",
      pluralDisplayName: "issuedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceRecord,
    metadata: {
      apiName: "issuingBody",
      displayName: "issuingBody",
      pluralDisplayName: "issuingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bodyId",
});

export const actionRegisterBidderEntity = defineCreateObjectAction({
  objectType: objBiddershoEntity,
  apiName: "register-bidder-entity",
  displayName: "Register Bidder Entity",
  description: "Create a new bidder entity record with RCCM and DGI registration details, validating OHADA company-law requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rccmRegistrationNumber: reqStr(),
    dgiTaxId: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcurementProcedure = defineCreateObjectAction({
  objectType: objProcurementProcedure,
  apiName: "initiate-procurement-procedure",
  displayName: "Initiate Procurement Procedure",
  description: "Open a new public-sector procurement procedure under the Code des Marchés Publics, setting publication date and submission deadline.",
  status: "active",
  parameterConfiguration: {
    procedureId: reqStr(),
    procedureType: reqStr(),
    contractingAuthority: reqStr(),
    estimatedValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a compliance phase from in-progress to completed, recording the completion timestamp and triggering downstream phase evaluation.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isMandatory: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueComplianceDetermination = defineCreateObjectAction({
  objectType: objComplianceRecord,
  apiName: "issue-compliance-determination",
  displayName: "Issue Compliance Determination",
  description: "Record a formal compliance determination by a regulatory body for a bidder entity, including evidence summary and escalation status.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    determination: reqStr(),
    determinedAt: reqTs(),
    determiningBodyId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateBidPreference = defineCreateObjectAction({
  objectType: objBiddershoEntity,
  apiName: "evaluate-bid-preference",
  displayName: "Evaluate Bid Preference",
  description: "Assess whether a bidder entity qualifies for national or gender preference under Art.80/81 of the Code des Marchés Publics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    rccmRegistrationNumber: reqStr(),
    dgiTaxId: reqStr(),
    legalForm: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
