import { AuditStatus } from '@plugins/types/brand-health.enums'

export const AUDIT_POLL_INTERVAL_MS = 15000

const RUNNING_AUDIT_STATUSES: string[] = [AuditStatus.Pending, AuditStatus.InProgress]

export function isAuditRunning(auditStatus?: string | null) {
  return (
    auditStatus !== undefined &&
    auditStatus !== null &&
    RUNNING_AUDIT_STATUSES.includes(auditStatus)
  )
}
