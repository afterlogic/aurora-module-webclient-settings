<script setup lang="ts">
import { onMounted } from 'vue'

import AppLayout from '@/commons/components/AppLayout.vue'
import { t } from '@/commons/i18n/i18n'
import { prefetchMailAccountsSubEntities } from '@/features/mail/utils/prefetchMailAccountsSubEntities'

import SettingsNavigationPanel from '../components/SettingsNavigationPanel.vue'
import { useSettingsRoute } from '../composables/useSettingsRoute'
import { useSettingsView } from '../composables/useSettingsView'

const { tabs, isTabSelected } = useSettingsRoute()
const { currentTab, navigateToTab } = useSettingsView()

onMounted(() => {
  void prefetchMailAccountsSubEntities()
})
</script>

<template>
  <AppLayout screen-class="SettingsLayout">
    <div class="panels settings" data-test-id="settings">
      <SettingsNavigationPanel
        :tabs="tabs"
        :is-tab-selected="isTabSelected"
        @change-tab="navigateToTab"
      />

      <div class="panel data">
        <div v-if="currentTab" class="panel_content">
          <div :class="['middle_bar', currentTab.name]" :data-test-id="'settings-' + currentTab.name">
            <component :is="currentTab.component" />
          </div>
        </div>

        <div v-else-if="tabs.length === 0" class="panel_content">
          <h2 class="settings_heading">{{ t('COREWEBCLIENT/HEADING_SETTINGS_TABNAME') }}</h2>
          <div class="fields">
            <div class="row">
              <span class="value text">{{ t('COREWEBCLIENT/INFO_NO_SETTINGS_TABS') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
