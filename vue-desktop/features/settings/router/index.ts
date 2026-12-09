import type { RouteRecordRaw } from 'vue-router'

import { isAppModuleConfigured } from '@/commons/utils/appModules'

import { SETTINGS_ROUTE_NAME, getSettingsPath } from '../config/hashModuleNames'
import { getRegisteredSettingsTabs } from '../utils/settingsTabsRegistry'

export function createSettingsRoutes(): RouteRecordRaw[] {
  if (!isAppModuleConfigured('settings')) {
    return []
  }

  return [
    {
      path: getSettingsPath(),
      redirect: () => {
        const firstTab = getRegisteredSettingsTabs()[0]

        return firstTab ? `${getSettingsPath()}/${firstTab.name}` : getSettingsPath()
      },
    },
    {
      path: `${getSettingsPath()}/:pathMatch(.*)*`,
      name: SETTINGS_ROUTE_NAME,
      component: () => import('../views/SettingsView.vue'),
    },
  ]
}
