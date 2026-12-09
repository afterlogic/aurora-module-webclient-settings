import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import {
  SETTINGS_ROUTE_NAME,
  getSettingsPath,
  getSettingsTabPath,
  parseSettingsPathSegments,
} from '../config/hashModuleNames'
import { getRegisteredSettingsTabs } from '../utils/settingsTabsRegistry'

export function useSettingsRoute() {
  const route = useRoute()
  const router = useRouter()

  const tabs = computed(() => getRegisteredSettingsTabs())

  const pathSegments = computed(() => parseSettingsPathSegments(route.params.pathMatch))

  const currentTabName = computed(() => pathSegments.value[0] ?? '')

  const currentTab = computed(() => {
    const tabName = currentTabName.value

    if (tabName !== '') {
      return tabs.value.find((tab) => tab.name === tabName) ?? null
    }

    return tabs.value[0] ?? null
  })

  function isTabSelected(tabName: string): boolean {
    const activeTabName = currentTab.value?.name ?? ''

    return activeTabName === tabName
  }

  async function changeTab(tabName: string): Promise<void> {
    if (currentTabName.value === tabName) {
      return
    }

    await router.push(getSettingsTabPath(tabName))
  }

  function getDefaultTabRedirectPath(): string {
    const firstTab = tabs.value[0]

    if (!firstTab) {
      return getSettingsPath()
    }

    return getSettingsTabPath(firstTab.name)
  }

  return {
    routeName: SETTINGS_ROUTE_NAME,
    tabs,
    currentTabName,
    currentTab,
    isTabSelected,
    changeTab,
    getDefaultTabRedirectPath,
  }
}
