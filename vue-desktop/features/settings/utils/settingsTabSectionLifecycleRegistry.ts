import type { SettingsTabLifecycle } from '../types/settingsTab'

const tabSectionLifecycles = new Map<string, Map<string, SettingsTabLifecycle>>()

function getTabSections(tabName: string): Map<string, SettingsTabLifecycle> {
  const sections = tabSectionLifecycles.get(tabName)

  if (sections) {
    return sections
  }

  const created = new Map<string, SettingsTabLifecycle>()
  tabSectionLifecycles.set(tabName, created)

  return created
}

export function registerSettingsTabSectionLifecycle(
  tabName: string,
  sectionId: string,
  lifecycle: SettingsTabLifecycle,
): void {
  getTabSections(tabName).set(sectionId, lifecycle)
}

export function unregisterSettingsTabSectionLifecycle(tabName: string, sectionId: string): void {
  const sections = tabSectionLifecycles.get(tabName)

  if (!sections) {
    return
  }

  sections.delete(sectionId)

  if (sections.size === 0) {
    tabSectionLifecycles.delete(tabName)
  }
}

export function getSettingsTabSectionLifecycles(tabName: string): SettingsTabLifecycle[] {
  const sections = tabSectionLifecycles.get(tabName)

  if (!sections) {
    return []
  }

  return [...sections.values()]
}
