import { isAppModuleConfigured } from '@/commons/utils/appModules'

import { registerActiveServerSettingsTabs } from '@/features/activeserver/registerSettingsTabs'
import { registerCalendarSettingsTabs } from '@/features/calendar/registerSettingsTabs'
import { registerContactsSettingsTabs } from '@/features/contacts/registerSettingsTabs'
import { registerCoreWebclientSettingsTabs } from '@/features/core-webclient/registerSettingsTabs'
import { registerFilesSettingsTabs } from '@/features/files/registerSettingsTabs'
import { registerMailSettingsTabs } from '@/features/mail/registerSettingsTabs'
import { registerMobileAppsSettingsTabs } from '@/features/mobile-apps/registerSettingsTabs'
import { registerMobileSyncSettingsTabs } from '@/features/mobilesync/registerSettingsTabs'
import { registerOAuthIntegrationsSettingsTabs } from '@/features/oauth-integrations/registerSettingsTabs'
import { registerOpenPgpSettingsTabs } from '@/features/openpgp/registerSettingsTabs'
import { registerOutlookSyncSettingsTabs } from '@/features/outlooksync/registerSettingsTabs'
import { registerParanoidEncryptionSettingsTabs } from '@/features/paranoid-encryption/registerSettingsTabs'
import { registerRocketChatSettingsTabs } from '@/features/rocketchat/registerSettingsTabs'
import { registerSecuritySettingsTabs } from '@/features/security/registerSettingsTabs'

let settingsRegistered = false

export function registerSettingsModule(): void {
  if (settingsRegistered || !isAppModuleConfigured('settings')) {
    return
  }

  registerCoreWebclientSettingsTabs()
  registerMailSettingsTabs()
  registerContactsSettingsTabs()
  registerCalendarSettingsTabs()
  registerFilesSettingsTabs()
  registerMobileSyncSettingsTabs()
  registerOutlookSyncSettingsTabs()
  registerOpenPgpSettingsTabs()

  // Tabs below have no entry in the backend-driven SettingsWebclient.TabsOrder
  // config, so their relative order falls back to registration order (see
  // settingsTabsRegistry.ts). Legacy determines that order by scanning its
  // modules/ directory alphabetically by folder name (an artifact of PHP's
  // unsorted readdir, not an explicit priority) — mirror that exact order
  // here for visual parity: ActiveServer, CoreParanoidEncryptionWebclientPlugin,
  // Dropbox/Facebook/Google, MobileAppsWebclient, RocketChatWebclient,
  // SecuritySettingsWebclient.
  registerActiveServerSettingsTabs()
  registerParanoidEncryptionSettingsTabs()
  registerOAuthIntegrationsSettingsTabs()
  registerMobileAppsSettingsTabs()
  registerRocketChatSettingsTabs()
  registerSecuritySettingsTabs()

  settingsRegistered = true
}
