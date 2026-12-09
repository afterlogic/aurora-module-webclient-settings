import type { SettingsTabSectionDefinition } from '../types/settingsTabSection'

interface RegisteredSettingsTabSection {
  definition: SettingsTabSectionDefinition
  order: number
}

const settingsTabSections = new Map<string, Map<string, RegisteredSettingsTabSection>>()
let registrationCounter = 0

export function registerSettingsTabSection(
  tabName: string,
  sectionName: string,
  definition: SettingsTabSectionDefinition,
): void {
  const tabSections = settingsTabSections.get(tabName) ?? new Map<string, RegisteredSettingsTabSection>()

  tabSections.set(sectionName, {
    definition,
    order: registrationCounter++,
  })

  settingsTabSections.set(tabName, tabSections)
}

export function getSettingsTabSections(tabName: string): SettingsTabSectionDefinition[] {
  const tabSections = settingsTabSections.get(tabName)

  if (!tabSections) {
    return []
  }

  return [...tabSections.entries()]
    .sort((left, right) => left[1].order - right[1].order)
    .map(([, entry]) => entry.definition)
    .filter((section) => (section.visible ? section.visible() : true))
}
