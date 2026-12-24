<script setup lang="ts">
import { Icon } from '@iconify/vue'

const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
    color?: string
  }>(),
  { size: 18, color: 'currentColor' },
)
</script>

<template>
  <Icon :icon="props.name" :width="props.size" :height="props.size" :color="props.color" />
</template>
