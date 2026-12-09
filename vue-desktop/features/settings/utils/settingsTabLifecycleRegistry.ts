import type { SettingsTabLifecycle } from '../types/settingsTab'

const tabLifecycles = new Map<string, SettingsTabLifecycle>()

export function registerSettingsTabLifecycle(tabName: string, lifecycle: SettingsTabLifecycle): void {
  tabLifecycles.set(tabName, lifecycle)
}

export function unregisterSettingsTabLifecycle(tabName: string): void {
  tabLifecycles.delete(tabName)
}

export function getSettingsTabLifecycle(tabName: string): SettingsTabLifecycle | undefined {
  return tabLifecycles.get(tabName)
}
