import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace closeOperatorConsoleSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consoleVersion: {
      displayName: 'ConsoleVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    interactionCount: {
      displayName: 'InteractionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sessionToken: {
      displayName: 'SessionToken';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Deactivates an OperatorConsoleSession by setting isActive to false.
   */
  export interface Params {
    readonly consoleVersion: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interactionCount: ActionParam.PrimitiveType<'integer'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sessionToken: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deactivates an OperatorConsoleSession by setting isActive to false.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: closeOperatorConsoleSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<closeOperatorConsoleSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivates an OperatorConsoleSession by setting isActive to false.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consoleVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} interactionCount
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} sessionToken
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface closeOperatorConsoleSession extends ActionDefinition<closeOperatorConsoleSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'closeOperatorConsoleSession';
    description: 'Deactivates an OperatorConsoleSession by setting isActive to false.';
    displayName: 'Close Operator Console Session';
    modifiedEntities: {
      OperatorConsoleSession: {
        created: true;
        modified: false;
      };
    };
    parameters: closeOperatorConsoleSession.ParamsDefinition;
    rid: 'ri.action.close-operator-console-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'close-operator-console-session';

    signatures: closeOperatorConsoleSession.Signatures;
  };
  apiName: 'closeOperatorConsoleSession';
  type: 'action';
  unsanitizedApiName: 'close-operator-console-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const closeOperatorConsoleSession: closeOperatorConsoleSession = {
  apiName: 'closeOperatorConsoleSession',
  type: 'action',
  unsanitizedApiName: 'close-operator-console-session',
  osdkMetadata: $osdkMetadata,
};
