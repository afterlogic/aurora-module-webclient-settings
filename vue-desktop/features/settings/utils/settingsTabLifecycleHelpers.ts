import type { SettingsTabLifecycle } from '../types/settingsTab'

import { getSettingsTabLifecycle } from './settingsTabLifecycleRegistry'
import { getSettingsTabSectionLifecycles } from './settingsTabSectionLifecycleRegistry'

export function tabHasUnsavedChanges(tabName: string): boolean {
  const lifecycle = getSettingsTabLifecycle(tabName)

  if (lifecycle?.hasUnsavedChanges?.()) {
    return true
  }

  return getSettingsTabSectionLifecycles(tabName).some((section) => section.hasUnsavedChanges?.())
}

export function revertTabChanges(tabName: string): void {
  getSettingsTabLifecycle(tabName)?.revert?.()
  getSettingsTabSectionLifecycles(tabName).forEach((section) => section.revert?.())
}
