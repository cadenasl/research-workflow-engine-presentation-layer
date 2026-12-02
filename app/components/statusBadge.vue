
<script setup lang="ts">
import type { JobStatus } from '~/types/job'

defineProps<{
  status: JobStatus
}>()

const statusStyles: Record<JobStatus, string> = {
  PENDING: 'bg-amber-50 text-amber-700',
  RUNNING: 'bg-blue-50 text-blue-700',
  COMPLETED: 'bg-emerald-50 text-emerald-700',
  FAILED: 'bg-red-50 text-red-700',
}
</script>

<template>
  <span
    class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
    :class="statusStyles[status]"
  >
    <span class="h-1.5 w-1.5 rounded-full bg-current"></span>
    {{ status }}
  </span>
</template>
