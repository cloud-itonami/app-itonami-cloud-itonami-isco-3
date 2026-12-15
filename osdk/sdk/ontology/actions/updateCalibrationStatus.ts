import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateCalibrationStatus {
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
    expired: {
      displayName: 'Expired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instrumentType: {
      displayName: 'InstrumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastCalibratedAt: {
      displayName: 'LastCalibratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    standardCode: {
      displayName: 'StandardCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    toleranceRange: {
      displayName: 'ToleranceRange';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Marks a CalibrationStandard as expired or renews its lastCalibratedAt timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType: ActionParam.PrimitiveType<'string'>;

    readonly lastCalibratedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly standardCode: ActionParam.PrimitiveType<'string'>;

    readonly toleranceRange: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a CalibrationStandard as expired or renews its lastCalibratedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateCalibrationStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateCalibrationStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a CalibrationStandard as expired or renews its lastCalibratedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [expired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentType
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastCalibratedAt]
 * @param {ActionParam.PrimitiveType<"string">} standardCode
 * @param {ActionParam.PrimitiveType<"double">} toleranceRange
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateCalibrationStatus extends ActionDefinition<updateCalibrationStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateCalibrationStatus';
    description: 'Marks a CalibrationStandard as expired or renews its lastCalibratedAt timestamp.';
    displayName: 'Update Calibration Status';
    modifiedEntities: {
      CalibrationStandard: {
        created: true;
        modified: false;
      };
    };
    parameters: updateCalibrationStatus.ParamsDefinition;
    rid: 'ri.action.update-calibration-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-calibration-status';

    signatures: updateCalibrationStatus.Signatures;
  };
  apiName: 'updateCalibrationStatus';
  type: 'action';
  unsanitizedApiName: 'update-calibration-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateCalibrationStatus: updateCalibrationStatus = {
  apiName: 'updateCalibrationStatus',
  type: 'action',
  unsanitizedApiName: 'update-calibration-status',
  osdkMetadata: $osdkMetadata,
};
