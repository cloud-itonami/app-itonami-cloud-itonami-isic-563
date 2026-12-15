export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-563" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-563-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.beverageservingcoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic563" as const;
export const ONTOLOGY_DISPLAY_NAME = "Beverage Serving Administrative Coordination" as const;
export const ONTOLOGY_SUMMARY = "Administrative coordination ontology for bars, cafes, and beverage-serving establishments covering table scheduling, order-queue tracking, non-beverage supply coordination, staff shift proposals, and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/beverage-serving-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SeatingArrangement": "entityId",
  "OrderQueueEntry": "entityId",
  "SupplyCoordinationRecord": "entityId",
  "StaffShiftProposal": "entityId",
  "SafetyConcernEscalation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-seating-reschedule": {
    "objectType": "SeatingArrangement",
    "primaryKey": "entityId"
  },
  "advance-order-queue-status": {
    "objectType": "OrderQueueEntry",
    "primaryKey": "entityId"
  },
  "flag-supply-reorder": {
    "objectType": "SupplyCoordinationRecord",
    "primaryKey": "entityId"
  },
  "submit-staff-shift-proposal": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  },
  "escalate-safety-concern": {
    "objectType": "SafetyConcernEscalation",
    "primaryKey": "entityId"
  },
  "resolve-safety-concern": {
    "objectType": "SafetyConcernEscalation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
