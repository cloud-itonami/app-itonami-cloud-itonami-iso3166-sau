export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-sau" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saumarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Sau" as const;
export const ONTOLOGY_DISPLAY_NAME = "Saudi Arabia Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Saudi Arabia public-sector market-entry and procurement compliance, covering statutory requirements, regional culture catalogs, market-entry phases, and governance operations." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sau-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StatutoryRequirement": "entityId",
  "RegionalCultureEntry": "entityId",
  "MarketEntryPhase": "entityId",
  "MarketEntryRegistry": "entityId",
  "ComplianceGovernor": "entityId",
  "CultureFact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-statutory-requirement": {
    "objectType": "StatutoryRequirement",
    "primaryKey": "entityId"
  },
  "complete-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "update-registry-status": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  },
  "activate-compliance-governor": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "flag-sa-entity-missing": {
    "objectType": "MarketEntryRegistry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
