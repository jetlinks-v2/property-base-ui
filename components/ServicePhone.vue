<script setup lang="ts">
import { computed } from 'vue'
import type { FieldDisplayProps } from '@jetlinks-web-core/field-renderers/types'

const props = defineProps<FieldDisplayProps>()
const phone = computed(() => String(props.value ?? '').trim())
const dial = computed(() => /^\+?[\d ()-]{3,32}$/.test(phone.value) ? phone.value.replace(/[ ()-]/g, '') : '')
</script>

<template>
  <a v-if="dial" :href="'tel:' + dial" @click.stop>{{ phone }}</a>
  <span v-else>{{ phone || '—' }}</span>
</template>
