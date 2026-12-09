import { getRawSetting } from '@/commons/utils/settings'

import type { SettingsTabDefinition } from '../types/settingsTab'

const settingsTabs: SettingsTabDefinition[] = []

const DEFAULT_TABS_ORDER = [
  'common',
  'mail',
  'mail-accounts',
  'contacts',
  'manage-addressbooks',
  'calendar',
  'files',
  'mobilesync',
  'outlooksync',
  'mobile-apps',
  'activeserver',
  'chat',
  'helpdesk',
  'security',
  'two-factor-auth',
  'ip-allow-list',
  'reset-password',
  'openpgp',
  'paranoid-encryption',
  'google',
  'dropbox',
  'facebook',
] as const

function parseTabsOrder(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [...DEFAULT_TABS_ORDER]
  }

  const parsed = raw.filter((entry): entry is string => typeof entry === 'string')

  return parsed.length > 0 ? parsed : [...DEFAULT_TABS_ORDER]
}

export function getSettingsTabsOrder(): string[] {
  const section = getRawSetting('SettingsWebclient')
  const tabsOrder =
    section && typeof section === 'object' && !Array.isArray(section)
      ? (section as Record<string, unknown>).TabsOrder
      : undefined

  return parseTabsOrder(tabsOrder)
}

export function registerSettingsTab(definition: SettingsTabDefinition): void {
  const index = settingsTabs.findIndex((tab) => tab.name === definition.name)

  if (index >= 0) {
    settingsTabs[index] = definition
    return
  }

  settingsTabs.push(definition)
}

export function getRegisteredSettingsTabs(): SettingsTabDefinition[] {
  const order = getSettingsTabsOrder()
  const lastIndex = order.length

  return [...settingsTabs]
    .filter((tab) => (tab.visible ? tab.visible() : true))
    .sort((left, right) => {
      const leftIndex = order.indexOf(left.name)
      const rightIndex = order.indexOf(right.name)

      return (
        (leftIndex !== -1 ? leftIndex : lastIndex) - (rightIndex !== -1 ? rightIndex : lastIndex)
      )
    })
}
