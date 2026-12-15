export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-3-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco3technicians" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 3 — Technicians and Associate Professionals" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 major group 3 technicians and associate professionals, covering calibration, test-kit delivery, evidence collection, and operator-console workflows within the cloud-itonami fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco3-technicians-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TechnicianProfile": "entityId",
  "CalibrationStandard": "entityId",
  "TestKitDelivery": "entityId",
  "EvidenceRecord": "entityId",
  "OperatorConsoleSession": "entityId",
  "HermesProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-technician-profile": {
    "objectType": "TechnicianProfile",
    "primaryKey": "entityId"
  },
  "update-calibration-status": {
    "objectType": "CalibrationStandard",
    "primaryKey": "entityId"
  },
  "confirm-test-kit-delivery": {
    "objectType": "TestKitDelivery",
    "primaryKey": "entityId"
  },
  "verify-evidence-record": {
    "objectType": "EvidenceRecord",
    "primaryKey": "entityId"
  },
  "close-operator-console-session": {
    "objectType": "OperatorConsoleSession",
    "primaryKey": "entityId"
  },
  "deploy-hermes-profile": {
    "objectType": "HermesProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
