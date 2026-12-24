import type { DesktopModule } from '@/commons/desktopModules'
import { createSettingsRoutes } from '@/features/settings/router'
import { registerSettingsModule } from '@/features/settings/registerSettings'
import { registerSettingsHeader } from '@/features/settings/registerSettingsHeader'

export default {
  routes: createSettingsRoutes,
  registerMain() {
    registerSettingsModule()
    registerSettingsHeader()
  },
} satisfies DesktopModule
