export enum AuditStatus {
  Success = 'SUCCESS',
  Failed = 'FAILED',
  InProgress = 'IN_PROGRESS',
  Pending = 'PENDING',
}

export enum BrandHealthIssueSeverity {
  Failed = 'failed',
  Warning = 'warning',
  Passed = 'passed',
}

export enum BrandHealthFixKind {
  GeneratedFile = 'generated-file',
  PageWorklist = 'page-worklist',
  AssetList = 'asset-list',
  LinkList = 'link-list',
  Steps = 'steps',
}
