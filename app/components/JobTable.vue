<script setup lang="ts">
import type { Job } from '~/types/job'
import StatusBadge from './statusBadge.vue'

defineProps<{
  jobs: Job[]
}>()

const formatDate = (date: string) => {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(date))
}
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

    <div class="overflow-x-auto">
      <table class="w-full text-left text-sm">

        <thead class="border-b border-slate-200 bg-slate-50 text-slate-500">
          <tr>
            <th scope="col" class="px-6 py-4 font-medium">Job ID</th>
            <th scope="col" class="px-6 py-4 font-medium">Job Name</th>
            <th scope="col" class="px-6 py-4 font-medium">Status</th>
            <th scope="col" class="px-6 py-4 font-medium">Created At (UTC)</th>
          </tr>
        </thead>

        <tbody class="divide-y divide-slate-100">

          <tr
            v-for="job in jobs"
            :key="job.id"
            class="transition-colors hover:bg-slate-50"
          >
            <td class="whitespace-nowrap px-6 py-4 font-mono text-xs text-slate-500">
              {{ job.id.slice(0, 8) }}
            </td>

            <td class="whitespace-nowrap px-6 py-4 font-medium text-slate-900">
              {{ job.name }}
            </td>

            <td class="whitespace-nowrap px-6 py-4">
              <StatusBadge :status="job.status" />
            </td>

            <td class="whitespace-nowrap px-6 py-4 text-slate-500">
              {{ formatDate(job.createdAt) }}
            </td>
          </tr>

          <tr v-if="jobs.length === 0">
            <td colspan="4" class="px-6 py-12 text-center text-slate-500">
              No jobs found.
            </td>
          </tr>

        </tbody>
      </table>
    </div>

  </div>
</template>


