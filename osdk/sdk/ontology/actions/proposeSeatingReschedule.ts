import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeSeatingReschedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityCount: {
      displayName: 'CapacityCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRescheduledAt: {
      displayName: 'LastRescheduledAt';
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
    zoneLabel: {
      displayName: 'ZoneLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates or updates a scheduling adjustment for a seating arrangement, recording the new time slot and marking the arrangement as rescheduled.
   */
  export interface Params {
    readonly capacityCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRescheduledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly zoneLabel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a scheduling adjustment for a seating arrangement, recording the new time slot and marking the arrangement as rescheduled.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeSeatingReschedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeSeatingReschedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a scheduling adjustment for a seating arrangement, recording the new time slot and marking the arrangement as rescheduled.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRescheduledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} zoneLabel
 */
export interface proposeSeatingReschedule extends ActionDefinition<proposeSeatingReschedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeSeatingReschedule';
    description: 'Creates or updates a scheduling adjustment for a seating arrangement, recording the new time slot and marking the arrangement as rescheduled.';
    displayName: 'Propose Seating Reschedule';
    modifiedEntities: {
      SeatingArrangement: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeSeatingReschedule.ParamsDefinition;
    rid: 'ri.action.propose-seating-reschedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-seating-reschedule';

    signatures: proposeSeatingReschedule.Signatures;
  };
  apiName: 'proposeSeatingReschedule';
  type: 'action';
  unsanitizedApiName: 'propose-seating-reschedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeSeatingReschedule: proposeSeatingReschedule = {
  apiName: 'proposeSeatingReschedule',
  type: 'action',
  unsanitizedApiName: 'propose-seating-reschedule',
  osdkMetadata: $osdkMetadata,
};
