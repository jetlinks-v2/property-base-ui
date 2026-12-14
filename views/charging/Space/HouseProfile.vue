<script setup lang="ts">
import { computed, reactive, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { usePermission } from '@jetlinks-web/hooks'
import type { ObjectPageProps } from '@jetlinks-web-core/components/ObjectPage'
import { useHouseEditor } from '../../../hooks/archive/useHouseEditor'
import HouseEditor from './HouseEditor.vue'

const props = defineProps<ObjectPageProps>()
const { t } = useI18n()
const { hasPerm: canSave } = usePermission(computed(() => 'charging/Space:save'))
// The source must assert the project binding. A space ID or a tree ancestor cannot identify a project.
const project = computed(() => {
  const profile = props.profile?.profile
  if (!props.active || !profile?.available || profile.providerId !== 'property-base' || profile.profileKey !== 'house'
    || profile.object.type !== 'space' || props.object.type !== 'space' || profile.object.id !== props.object.id
    || profile.record?.type !== 'org') return
  return profile.record.id
})
const scope = reactive({ projectId: '' })
const { open, house, loading, saving, failed, readOnly, select, save, close } = useHouseEditor(scope, () => {})
const editable = computed(() => !!project.value && !props.preview && canSave.value)
watch([project, () => props.object.id, editable], () => {
  close()
  scope.projectId = project.value || ''
}, { immediate: true, flush: 'sync' })
function show(view: boolean) {
  if (!scope.projectId || saving.value || (!view && !editable.value)) return
  void select(props.object.id, view)
}
async function beforeLeave() {
  if (saving.value) return false
  if (open.value && !readOnly.value && !window.confirm(t('PropertyBase.leaveHouse'))) return false
  close()
  return true
}
defineExpose({ beforeLeave })
</script>

<template>
  <a-space v-if="project">
    <a-button @click="show(true)">{{ t('Archive.detail') }}</a-button>
    <a-button v-if="editable" @click="show(false)">{{ t('Archive.edit') }}</a-button>
    <HouseEditor :open="open" :house="house" :state="{ loading, failed, saving, readOnly: readOnly || !editable }"
      @close="close" @retry="show(readOnly)" @save="editable && save($event)" />
  </a-space>
</template>
