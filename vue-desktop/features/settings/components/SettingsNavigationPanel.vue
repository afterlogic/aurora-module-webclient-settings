<script setup lang="ts">
import { t } from '@/commons/i18n/i18n'

import type { SettingsTabDefinition } from '../types/settingsTab'

defineProps<{
  tabs: SettingsTabDefinition[]
  isTabSelected: (tabName: string) => boolean
}>()

const emit = defineEmits<{
  'change-tab': [tabName: string]
}>()

function onTabKeydown(event: KeyboardEvent, tabName: string, index: number, tabs: SettingsTabDefinition[]): void {
  if (tabs.length === 0) {
    return
  }

  const lastIndex = tabs.length - 1

  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
    event.preventDefault()
    const nextTab = tabs[index < lastIndex ? index + 1 : 0]

    if (nextTab) {
      emit('change-tab', nextTab.name)
    }
    return
  }

  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
    event.preventDefault()
    const previousTab = tabs[index > 0 ? index - 1 : lastIndex]

    if (previousTab) {
      emit('change-tab', previousTab.name)
    }
    return
  }

  if (event.key === 'Home') {
    event.preventDefault()
    const firstTab = tabs[0]

    if (firstTab) {
      emit('change-tab', firstTab.name)
    }
    return
  }

  if (event.key === 'End') {
    event.preventDefault()
    const lastTab = tabs[lastIndex]

    if (lastTab) {
      emit('change-tab', lastTab.name)
    }
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    emit('change-tab', tabName)
  }
}
</script>

<template>
  <div class="panel left_panel navigation_panel">
    <div class="panel_content">
      <div class="middle_bar">
        <div class="panel_center">
          <div class="items_list" role="tablist" :aria-label="t('COREWEBCLIENT/HEADING_SETTINGS_TABNAME')">
            <div
              v-for="(tab, index) in tabs"
              :key="tab.name"
              role="tab"
              tabindex="0"
              class="item canSelect"
              :class="[tab.name, { selected: isTabSelected(tab.name) }]"
              :id="`selenium_settings_${tab.name}`"
              data-test-id="settings-tab"
              :aria-selected="isTabSelected(tab.name)"
              @click="emit('change-tab', tab.name)"
              @keydown="onTabKeydown($event, tab.name, index, tabs)"
            >
              <span class="title">
                <span class="name">
                  <span class="icon"></span>{{ ' ' }}<span class="text">{{ t(tab.titleKey) }}</span>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
