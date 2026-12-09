import type { Component } from 'vue'

export interface SettingsTabSectionDefinition {
  component: Component
  visible?: () => boolean
}
