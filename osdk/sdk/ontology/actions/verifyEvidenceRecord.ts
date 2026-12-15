import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyEvidenceRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capturedAt: {
      displayName: 'CapturedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    evidenceType: {
      displayName: 'EvidenceType';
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
    hashDigest: {
      displayName: 'HashDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceScript: {
      displayName: 'SourceScript';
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Validates the hashDigest of an EvidenceRecord and sets the verified flag to true.
   */
  export interface Params {
    readonly capturedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceType: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hashDigest: ActionParam.PrimitiveType<'string'>;

    readonly sourceScript: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validates the hashDigest of an EvidenceRecord and sets the verified flag to true.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyEvidenceRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyEvidenceRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validates the hashDigest of an EvidenceRecord and sets the verified flag to true.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [capturedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceType
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} hashDigest
 * @param {ActionParam.PrimitiveType<"string">} sourceScript
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface verifyEvidenceRecord extends ActionDefinition<verifyEvidenceRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyEvidenceRecord';
    description: 'Validates the hashDigest of an EvidenceRecord and sets the verified flag to true.';
    displayName: 'Verify Evidence Record';
    modifiedEntities: {
      EvidenceRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyEvidenceRecord.ParamsDefinition;
    rid: 'ri.action.verify-evidence-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-evidence-record';

    signatures: verifyEvidenceRecord.Signatures;
  };
  apiName: 'verifyEvidenceRecord';
  type: 'action';
  unsanitizedApiName: 'verify-evidence-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyEvidenceRecord: verifyEvidenceRecord = {
  apiName: 'verifyEvidenceRecord',
  type: 'action',
  unsanitizedApiName: 'verify-evidence-record',
  osdkMetadata: $osdkMetadata,
};
