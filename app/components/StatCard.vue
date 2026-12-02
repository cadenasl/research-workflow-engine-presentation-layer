
<script setup lang="ts">
defineProps<{
  label: string
  value: number
  color?: string
}>()
</script>

<template>
  <div
    class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
  >
    <p class="text-sm font-medium text-slate-500">
      {{ label }}
    </p>

    <p
      class="mt-2 text-3xl font-bold tracking-tight"
      :class="color || 'text-slate-900'"
    >
      {{ value }}
    </p>
  </div>
</template>
