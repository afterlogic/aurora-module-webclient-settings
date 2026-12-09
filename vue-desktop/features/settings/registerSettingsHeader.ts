import { useAppHeaderStore } from '@/commons/store/appHeader.store'
import { buildModuleHash, isAppModuleConfigured } from '@/commons/utils/appModules'
import { getBoolSetting } from '@/commons/utils/settings'

export function registerSettingsHeader(): void {
  if (!isAppModuleConfigured('settings')) {
    return
  }

  if (!getBoolSetting('CoreWebclient.AllowChangeSettings', false)) {
    return
  }

  const headerStore = useAppHeaderStore()

  headerStore.registerItem({
    moduleId: 'settings',
    type: 'link',
    linkTextKey: 'COREWEBCLIENT/HEADING_SETTINGS_TABNAME',
    hash: buildModuleHash('settings'),
    className: 'settings',
  })
}
