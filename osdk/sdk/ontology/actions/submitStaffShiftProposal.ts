import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitStaffShiftProposal {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    proposedShiftEnd: {
      displayName: 'ProposedShiftEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    proposedShiftStart: {
      displayName: 'ProposedShiftStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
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
  };

  /**
   * Creates a new administrative shift proposal with proposed start and end times, pending management approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved: ActionParam.PrimitiveType<'boolean'>;

    readonly proposedShiftEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly proposedShiftStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new administrative shift proposal with proposed start and end times, pending management approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitStaffShiftProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitStaffShiftProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new administrative shift proposal with proposed start and end times, pending management approval.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isApproved
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedShiftEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedShiftStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitStaffShiftProposal extends ActionDefinition<submitStaffShiftProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitStaffShiftProposal';
    description: 'Creates a new administrative shift proposal with proposed start and end times, pending management approval.';
    displayName: 'Submit Staff Shift Proposal';
    modifiedEntities: {
      StaffShiftProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitStaffShiftProposal.ParamsDefinition;
    rid: 'ri.action.submit-staff-shift-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-staff-shift-proposal';

    signatures: submitStaffShiftProposal.Signatures;
  };
  apiName: 'submitStaffShiftProposal';
  type: 'action';
  unsanitizedApiName: 'submit-staff-shift-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitStaffShiftProposal: submitStaffShiftProposal = {
  apiName: 'submitStaffShiftProposal',
  type: 'action',
  unsanitizedApiName: 'submit-staff-shift-proposal',
  osdkMetadata: $osdkMetadata,
};
