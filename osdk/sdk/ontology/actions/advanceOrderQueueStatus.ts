import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceOrderQueueStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    placedAt: {
      displayName: 'PlacedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    queuePosition: {
      displayName: 'QueuePosition';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    statusLabel: {
      displayName: 'StatusLabel';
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
   * Updates the status label and queue position of an order queue entry to reflect progress through the service pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly placedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly queuePosition: ActionParam.PrimitiveType<'integer'>;

    readonly statusLabel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the status label and queue position of an order queue entry to reflect progress through the service pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceOrderQueueStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceOrderQueueStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the status label and queue position of an order queue entry to reflect progress through the service pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"timestamp">} placedAt
 * @param {ActionParam.PrimitiveType<"integer">} queuePosition
 * @param {ActionParam.PrimitiveType<"string">} statusLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceOrderQueueStatus extends ActionDefinition<advanceOrderQueueStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceOrderQueueStatus';
    description: 'Updates the status label and queue position of an order queue entry to reflect progress through the service pipeline.';
    displayName: 'Advance Order Queue Status';
    modifiedEntities: {
      OrderQueueEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceOrderQueueStatus.ParamsDefinition;
    rid: 'ri.action.advance-order-queue-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-order-queue-status';

    signatures: advanceOrderQueueStatus.Signatures;
  };
  apiName: 'advanceOrderQueueStatus';
  type: 'action';
  unsanitizedApiName: 'advance-order-queue-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceOrderQueueStatus: advanceOrderQueueStatus = {
  apiName: 'advanceOrderQueueStatus',
  type: 'action',
  unsanitizedApiName: 'advance-order-queue-status',
  osdkMetadata: $osdkMetadata,
};
