import type { Component } from 'vue'

export type { SettingsTabSectionDefinition } from './settingsTabSection'

export interface SettingsTabLifecycle {
  hasUnsavedChanges?: () => boolean
  revert?: () => void
  onShow?: () => void
}

export interface SettingsTabDefinition {
  name: string
  titleKey: string
  component: Component
  visible?: () => boolean
}
