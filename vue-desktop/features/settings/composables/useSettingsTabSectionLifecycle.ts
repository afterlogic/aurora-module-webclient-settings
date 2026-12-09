import { onUnmounted, toValue, watch, type MaybeRefOrGetter } from 'vue'

import type { SettingsTabLifecycle } from '../types/settingsTab'
import {
  registerSettingsTabSectionLifecycle,
  unregisterSettingsTabSectionLifecycle,
} from '../utils/settingsTabSectionLifecycleRegistry'

export interface UseSettingsTabSectionLifecycleOptions {
  enabled?: MaybeRefOrGetter<boolean>
}

export function useSettingsTabSectionLifecycle(
  tabName: string,
  sectionId: string,
  lifecycle: SettingsTabLifecycle,
  options: UseSettingsTabSectionLifecycleOptions = {},
): void {
  const enabled = options.enabled ?? true

  watch(
    () => toValue(enabled),
    (isEnabled, wasEnabled) => {
      if (wasEnabled) {
        unregisterSettingsTabSectionLifecycle(tabName, sectionId)
      }

      if (isEnabled) {
        registerSettingsTabSectionLifecycle(tabName, sectionId, lifecycle)
      }
    },
    { immediate: true },
  )

  onUnmounted(() => {
    unregisterSettingsTabSectionLifecycle(tabName, sectionId)
  })
}
