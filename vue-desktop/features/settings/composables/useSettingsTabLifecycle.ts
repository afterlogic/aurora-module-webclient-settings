import { onMounted, onUnmounted } from 'vue'

import type { SettingsTabLifecycle } from '../types/settingsTab'
import { useSettingsRoute } from '../composables/useSettingsRoute'
import {
  registerSettingsTabLifecycle,
  unregisterSettingsTabLifecycle,
} from '../utils/settingsTabLifecycleRegistry'

export function useSettingsTabLifecycle(tabName: string, lifecycle: SettingsTabLifecycle): void {
  const { currentTabName } = useSettingsRoute()

  registerSettingsTabLifecycle(tabName, lifecycle)

  onMounted(() => {
    if (currentTabName.value === tabName) {
      lifecycle.onShow?.()
    }
  })

  onUnmounted(() => {
    unregisterSettingsTabLifecycle(tabName)
  })
}
