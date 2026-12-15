export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tcd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tcdmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tcd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chad Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Chad's public-procurement compliance lifecycle under Décret N°2130/PR/2020 (Code des Marchés Publics), covering RCCM/DGI registration, ARMP/DGCMP oversight, and bid-preference ga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tcd-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BiddershoEntity": "entityId",
  "ProcurementProcedure": "procedureId",
  "RegulatoryBody": "bodyId",
  "CompliancePhase": "phaseId",
  "StatutoryProvision": "provisionId",
  "ComplianceRecord": "recordId"
} as const;
export const ACTION_BINDINGS = {
  "register-bidder-entity": {
    "objectType": "BiddershoEntity",
    "primaryKey": "entityId"
  },
  "initiate-procurement-procedure": {
    "objectType": "ProcurementProcedure",
    "primaryKey": "procedureId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "issue-compliance-determination": {
    "objectType": "ComplianceRecord",
    "primaryKey": "recordId"
  },
  "evaluate-bid-preference": {
    "objectType": "BiddershoEntity",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
