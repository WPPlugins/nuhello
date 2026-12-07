import { getNuhelloConfig } from '@/config/client-config'

const NEW_TAB_TARGET = '_blank'

export function openPortalHome() {
  const { appBase, organizationId } = getNuhelloConfig()
  window.open(organizationId === '' ? appBase : `${appBase}/${organizationId}`, NEW_TAB_TARGET)
}

export function openBillingPage() {
  const { appBase, organizationId } = getNuhelloConfig()
  const target = organizationId === '' ? appBase : `${appBase}/${organizationId}/billings`
  window.open(target, NEW_TAB_TARGET)
}

export function openUsagePage() {
  const { appBase, organizationId } = getNuhelloConfig()
  const target = organizationId === '' ? appBase : `${appBase}/${organizationId}/usages`
  window.open(target, NEW_TAB_TARGET)
}
