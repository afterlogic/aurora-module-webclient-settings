import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useRouter } from 'vue-router'

import { useModal } from '@/commons/composables/useModal'
import { t } from '@/commons/i18n/i18n'
import { setScreenUnsavedChangesSource } from '@/commons/utils/unsavedChangesRegistry'

import { useSettingsRoute } from './useSettingsRoute'
import {
  revertTabChanges,
  tabHasUnsavedChanges,
} from '../utils/settingsTabLifecycleHelpers'
import { getSettingsTabLifecycle } from '../utils/settingsTabLifecycleRegistry'

export function useSettingsView() {
  const router = useRouter()
  const modal = useModal()
  const { currentTab, currentTabName, changeTab, tabs, getDefaultTabRedirectPath } =
    useSettingsRoute()

  const resolvedCurrentTab = computed(() => {
    if (currentTab.value) {
      return currentTab.value
    }

    return tabs.value[0] ?? null
  })

  watch(
    [currentTabName, tabs],
    ([tabName]) => {
      if (tabName === '') {
        return
      }

      const isKnownTab = tabs.value.some((tab) => tab.name === tabName)

      if (!isKnownTab) {
        void router.replace(getDefaultTabRedirectPath())
      }
    },
    { immediate: true },
  )

  async function confirmDiscardChanges(tabName: string): Promise<boolean> {
    if (!tabHasUnsavedChanges(tabName)) {
      return true
    }

    try {
      await modal.confirm({
        message: t('COREWEBCLIENT/CONFIRM_DISCARD_CHANGES'),
      })
      revertTabChanges(tabName)
      return true
    } catch {
      return false
    }
  }

  async function navigateToTab(tabName: string): Promise<void> {
    if (currentTabName.value === tabName) {
      return
    }

    if (currentTabName.value !== '' && !(await confirmDiscardChanges(currentTabName.value))) {
      return
    }

    await changeTab(tabName)
  }

  watch(
    currentTabName,
    () => {
      const tab = resolvedCurrentTab.value

      if (!tab) {
        return
      }

      getSettingsTabLifecycle(tab.name)?.onShow?.()
    },
    { immediate: true },
  )

  onMounted(() => {
    document.documentElement.classList.add('non-adjustable')
    setScreenUnsavedChangesSource({
      hasUnsavedChanges: () => {
        const tabName = currentTabName.value

        return tabName !== '' && tabHasUnsavedChanges(tabName)
      },
      discardChanges: () => {
        const tabName = currentTabName.value

        if (tabName !== '') {
          revertTabChanges(tabName)
        }
      },
    })
  })

  onUnmounted(() => {
    document.documentElement.classList.remove('non-adjustable')
    setScreenUnsavedChangesSource(null)
  })

  return {
    currentTab: resolvedCurrentTab,
    navigateToTab,
    router,
  }
}
