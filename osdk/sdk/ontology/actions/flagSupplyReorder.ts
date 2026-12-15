import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagSupplyReorder {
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
    lastReplenishedAt: {
      displayName: 'LastReplenishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    supplyCategory: {
      displayName: 'SupplyCategory';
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
   * Marks a supply coordination record as needing reorder when the quantity on hand falls below the reorder threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReplenishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly reorderThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly supplyCategory: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a supply coordination record as needing reorder when the quantity on hand falls below the reorder threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagSupplyReorder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagSupplyReorder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a supply coordination record as needing reorder when the quantity on hand falls below the reorder threshold.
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReplenishedAt]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"integer">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"string">} supplyCategory
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagSupplyReorder extends ActionDefinition<flagSupplyReorder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagSupplyReorder';
    description: 'Marks a supply coordination record as needing reorder when the quantity on hand falls below the reorder threshold.';
    displayName: 'Flag Supply Reorder';
    modifiedEntities: {
      SupplyCoordinationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: flagSupplyReorder.ParamsDefinition;
    rid: 'ri.action.flag-supply-reorder';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-supply-reorder';

    signatures: flagSupplyReorder.Signatures;
  };
  apiName: 'flagSupplyReorder';
  type: 'action';
  unsanitizedApiName: 'flag-supply-reorder';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagSupplyReorder: flagSupplyReorder = {
  apiName: 'flagSupplyReorder',
  type: 'action',
  unsanitizedApiName: 'flag-supply-reorder',
  osdkMetadata: $osdkMetadata,
};
