import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-563 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSeatingArrangement = defineObject({
  apiName: "SeatingArrangement",
  displayName: "Seating Arrangement",
  pluralDisplayName: "Seating Arrangements",
  description: "A table or seating zone record within a beverage-serving establishment, used for scheduling logistics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    zoneLabel: str(),
    capacityCount: int(),
    isActive: bool(),
    lastRescheduledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOrderQueueEntry = defineObject({
  apiName: "OrderQueueEntry",
  displayName: "Order Queue Entry",
  pluralDisplayName: "Order Queue Entrys",
  description: "A tracked entry in the order-queue system for a beverage-serving establishment, monitoring status without making beverage preparation decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queuePosition: int(),
    statusLabel: str(),
    placedAt: ts(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationRecord = defineObject({
  apiName: "SupplyCoordinationRecord",
  displayName: "Supply Coordination Record",
  pluralDisplayName: "Supply Coordination Records",
  description: "A record tracking non-beverage supply items such as glassware, napkins, and cleaning supplies for a beverage-serving establishment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCategory: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    lastReplenishedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffShiftProposal = defineObject({
  apiName: "StaffShiftProposal",
  displayName: "Staff Shift Proposal",
  pluralDisplayName: "Staff Shift Proposals",
  description: "An administrative proposal for staff shift assignments, limited to scheduling logistics without certification or alcohol-service determinations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposedShiftStart: ts(),
    proposedShiftEnd: ts(),
    isApproved: bool(),
    submittedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcernEscalation = defineObject({
  apiName: "SafetyConcernEscalation",
  displayName: "Safety Concern Escalation",
  pluralDisplayName: "Safety Concern Escalations",
  description: "An escalated safety concern record covering facility hazards or intoxication welfare checks, always routed to human review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severityLevel: int(),
    isResolved: bool(),
    escalatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSeatingArrangementHasOrderQueue = defineLink({
  apiName: "seatingArrangementHasOrderQueue",
  one: {
    object: objSeatingArrangement,
    metadata: {
      apiName: "orderQueueEntries",
      displayName: "orderQueueEntries",
      pluralDisplayName: "orderQueueEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderQueueEntry,
    metadata: {
      apiName: "seatingArrangement",
      displayName: "seatingArrangement",
      pluralDisplayName: "seatingArrangement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyRecordSupportsSeating = defineLink({
  apiName: "supplyRecordSupportsSeating",
  one: {
    object: objSupplyCoordinationRecord,
    metadata: {
      apiName: "supportedSeatingArrangements",
      displayName: "supportedSeatingArrangements",
      pluralDisplayName: "supportedSeatingArrangements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeatingArrangement,
    metadata: {
      apiName: "supplyRecord",
      displayName: "supplyRecord",
      pluralDisplayName: "supplyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalCoversSeating = defineLink({
  apiName: "shiftProposalCoversSeating",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "coveredSeatingArrangements",
      displayName: "coveredSeatingArrangements",
      pluralDisplayName: "coveredSeatingArrangements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeatingArrangement,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyConcernLinkedToOrderQueue = defineLink({
  apiName: "safetyConcernLinkedToOrderQueue",
  one: {
    object: objSafetyConcernEscalation,
    metadata: {
      apiName: "linkedOrderQueueEntries",
      displayName: "linkedOrderQueueEntries",
      pluralDisplayName: "linkedOrderQueueEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOrderQueueEntry,
    metadata: {
      apiName: "safetyConcern",
      displayName: "safetyConcern",
      pluralDisplayName: "safetyConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkShiftProposalTriggersSafetyReview = defineLink({
  apiName: "shiftProposalTriggersSafetyReview",
  one: {
    object: objStaffShiftProposal,
    metadata: {
      apiName: "triggeredSafetyConcerns",
      displayName: "triggeredSafetyConcerns",
      pluralDisplayName: "triggeredSafetyConcerns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyConcernEscalation,
    metadata: {
      apiName: "shiftProposal",
      displayName: "shiftProposal",
      pluralDisplayName: "shiftProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeSeatingReschedule = defineCreateObjectAction({
  objectType: objSeatingArrangement,
  apiName: "propose-seating-reschedule",
  displayName: "Propose Seating Reschedule",
  description: "Creates or updates a scheduling adjustment for a seating arrangement, recording the new time slot and marking the arrangement as rescheduled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    zoneLabel: reqStr(),
    capacityCount: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceOrderQueueStatus = defineCreateObjectAction({
  objectType: objOrderQueueEntry,
  apiName: "advance-order-queue-status",
  displayName: "Advance Order Queue Status",
  description: "Updates the status label and queue position of an order queue entry to reflect progress through the service pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queuePosition: reqInt(),
    statusLabel: reqStr(),
    placedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSupplyReorder = defineCreateObjectAction({
  objectType: objSupplyCoordinationRecord,
  apiName: "flag-supply-reorder",
  displayName: "Flag Supply Reorder",
  description: "Marks a supply coordination record as needing reorder when the quantity on hand falls below the reorder threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCategory: reqStr(),
    quantityOnHand: reqInt(),
    reorderThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitStaffShiftProposal = defineCreateObjectAction({
  objectType: objStaffShiftProposal,
  apiName: "submit-staff-shift-proposal",
  displayName: "Submit Staff Shift Proposal",
  description: "Creates a new administrative shift proposal with proposed start and end times, pending management approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposedShiftStart: reqTs(),
    proposedShiftEnd: reqTs(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernEscalation,
  apiName: "escalate-safety-concern",
  displayName: "Escalate Safety Concern",
  description: "Creates a new safety concern escalation record with severity triage, always routing to human review regardless of severity level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcernEscalation,
  apiName: "resolve-safety-concern",
  displayName: "Resolve Safety Concern",
  description: "Marks an existing safety concern escalation as resolved after human review has been completed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severityLevel: reqInt(),
    isResolved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
