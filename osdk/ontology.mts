import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objTechnicianProfile = defineObject({
  apiName: "TechnicianProfile",
  displayName: "Technician Profile",
  pluralDisplayName: "Technician Profiles",
  description: "A registered technician or associate professional operating within the ISCO major group 3 domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iscoCode: str(),
    displayName: str(),
    regionCode: str(),
    certificationLevel: int(),
    activeStatus: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCalibrationStandard = defineObject({
  apiName: "CalibrationStandard",
  displayName: "Calibration Standard",
  pluralDisplayName: "Calibration Standards",
  description: "A calibration standard record used in physics.edn cases such as calibration-standard-setup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    standardCode: str(),
    instrumentType: str(),
    toleranceRange: dbl(),
    lastCalibratedAt: ts(),
    expired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTestKitDelivery = defineObject({
  apiName: "TestKitDelivery",
  displayName: "Test Kit Delivery",
  pluralDisplayName: "Test Kit Deliverys",
  description: "A test-kit delivery record corresponding to the test-kit-delivery case in physics.edn.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    kitIdentifier: str(),
    destinationSite: str(),
    itemCount: int(),
    shippedAt: ts(),
    deliveredStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEvidenceRecord = defineObject({
  apiName: "EvidenceRecord",
  displayName: "Evidence Record",
  pluralDisplayName: "Evidence Records",
  description: "An evidence artifact produced by the isco3_evidence scripts (CLJS or Python) for audit-ledger compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    sourceScript: str(),
    hashDigest: str(),
    capturedAt: ts(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorConsoleSession = defineObject({
  apiName: "OperatorConsoleSession",
  displayName: "Operator Console Session",
  pluralDisplayName: "Operator Console Sessions",
  description: "A session record for the operator-console.html sample, tracking technician console interactions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionToken: str(),
    consoleVersion: str(),
    interactionCount: int(),
    startedAt: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHermesProfile = defineObject({
  apiName: "HermesProfile",
  displayName: "Hermes Bot Profile",
  pluralDisplayName: "Hermes Bot Profiles",
  description: "A Hermes bot profile configuration (hermes/profiles/itonami-isco-3) governing automated technician workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileSlug: str(),
    soulDirective: str(),
    cronJobCount: int(),
    enabled: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTechnicianAssignedToCalibration = defineLink({
  apiName: "technicianAssignedToCalibration",
  one: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "calibrationStandards",
      displayName: "calibrationStandards",
      pluralDisplayName: "calibrationStandards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCalibrationStandard,
    metadata: {
      apiName: "assignedTechnicians",
      displayName: "assignedTechnicians",
      pluralDisplayName: "assignedTechnicians",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTechnicianOperatesConsole = defineLink({
  apiName: "technicianOperatesConsole",
  one: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "consoleSessions",
      displayName: "consoleSessions",
      pluralDisplayName: "consoleSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorConsoleSession,
    metadata: {
      apiName: "operatingTechnician",
      displayName: "operatingTechnician",
      pluralDisplayName: "operatingTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCalibrationProducesEvidence = defineLink({
  apiName: "calibrationProducesEvidence",
  one: {
    object: objCalibrationStandard,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEvidenceRecord,
    metadata: {
      apiName: "sourceCalibration",
      displayName: "sourceCalibration",
      pluralDisplayName: "sourceCalibration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTestKitDeliveredByTechnician = defineLink({
  apiName: "testKitDeliveredByTechnician",
  one: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "testKitDeliveries",
      displayName: "testKitDeliveries",
      pluralDisplayName: "testKitDeliveries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTestKitDelivery,
    metadata: {
      apiName: "deliveringTechnician",
      displayName: "deliveringTechnician",
      pluralDisplayName: "deliveringTechnician",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHermesProfileMonitorsTechnician = defineLink({
  apiName: "hermesProfileMonitorsTechnician",
  one: {
    object: objHermesProfile,
    metadata: {
      apiName: "monitoredTechnicians",
      displayName: "monitoredTechnicians",
      pluralDisplayName: "monitoredTechnicians",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTechnicianProfile,
    metadata: {
      apiName: "governingHermesProfile",
      displayName: "governingHermesProfile",
      pluralDisplayName: "governingHermesProfile",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTechnicianProfile = defineCreateObjectAction({
  objectType: objTechnicianProfile,
  apiName: "register-technician-profile",
  displayName: "Register Technician Profile",
  description: "Creates a new TechnicianProfile record with ISCO-08 occupation code and certification level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iscoCode: reqStr(),
    displayName: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCalibrationStatus = defineCreateObjectAction({
  objectType: objCalibrationStandard,
  apiName: "update-calibration-status",
  displayName: "Update Calibration Status",
  description: "Marks a CalibrationStandard as expired or renews its lastCalibratedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    standardCode: reqStr(),
    instrumentType: reqStr(),
    toleranceRange: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmTestKitDelivery = defineCreateObjectAction({
  objectType: objTestKitDelivery,
  apiName: "confirm-test-kit-delivery",
  displayName: "Confirm Test Kit Delivery",
  description: "Sets the deliveredStatus flag to true and records the delivery confirmation timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    kitIdentifier: reqStr(),
    destinationSite: reqStr(),
    itemCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyEvidenceRecord = defineCreateObjectAction({
  objectType: objEvidenceRecord,
  apiName: "verify-evidence-record",
  displayName: "Verify Evidence Record",
  description: "Validates the hashDigest of an EvidenceRecord and sets the verified flag to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    sourceScript: reqStr(),
    hashDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseOperatorConsoleSession = defineCreateObjectAction({
  objectType: objOperatorConsoleSession,
  apiName: "close-operator-console-session",
  displayName: "Close Operator Console Session",
  description: "Deactivates an OperatorConsoleSession by setting isActive to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionToken: reqStr(),
    consoleVersion: reqStr(),
    interactionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployHermesProfile = defineCreateObjectAction({
  objectType: objHermesProfile,
  apiName: "deploy-hermes-profile",
  displayName: "Deploy Hermes Profile",
  description: "Enables a HermesProfile and records the deployment timestamp for automated technician monitoring.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileSlug: reqStr(),
    soulDirective: reqStr(),
    cronJobCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
