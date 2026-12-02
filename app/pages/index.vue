
<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">

    <header class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div class="flex items-center gap-3">
          <div class="rounded-lg bg-indigo-600 px-3 py-2 font-bold text-white">
            TF
          </div>

          <h1 class="text-xl font-semibold">TaskFlow</h1>
        </div>

        <span class="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
          Demo Mode
        </span>
      </div>
    </header>

    <main class="mx-auto max-w-7xl px-6 py-8">
      <h2 class="text-3xl font-bold tracking-tight">
        Job Dashboard
      </h2>

<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

  <StatCard
    label="Total Jobs"
    :value="stats.total"
  />

  <StatCard
    label="Pending"
    :value="stats.pending"
    color="text-amber-600"
  />

  <StatCard
    label="Running"
    :value="stats.running"
    color="text-blue-600"
  />

  <StatCard
    label="Completed"
    :value="stats.completed"
    color="text-emerald-600"
  />

  <StatCard
    label="Failed"
    :value="stats.failed"
    color="text-red-600"
  />

</div>
<div class="mt-8">
  <JobForm @submit="handleSubmitJob" />
</div>
<section class="mt-10">

  <div class="mb-4 flex flex-wrap items-center justify-between gap-4">

    <div>
      <h3 class="text-xl font-semibold text-slate-900">
        Recent Jobs
      </h3>

      <p class="mt-1 text-sm text-slate-500">
        Showing {{ filteredJobs.length }} of {{ jobs.length }} jobs
      </p>
    </div>

    <select
      v-model="selectedStatus"
      aria-label="Filter jobs by status"
      class="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-indigo-500"
    >
      <option
        v-for="status in statusOptions"
        :key="status"
        :value="status"
      >
        {{ status === 'ALL' ? 'All Statuses' : status }}
      </option>
    </select>

  </div>

  <JobTable :jobs="filteredJobs" />

</section>

      <p class="mt-2 text-slate-500">
        Submit and monitor distributed background jobs.
      </p>
    </main>

  </div>
</template>



<script setup lang="ts">
import type { JobStatus } from '~/types/job'

const { jobs, stats, submitJob } = useJobs()

const selectedStatus = ref<JobStatus | 'ALL'>('ALL')

const statusOptions: (JobStatus | 'ALL')[] = [
  'ALL',
  'PENDING',
  'RUNNING',
  'COMPLETED',
  'FAILED',
]

const filteredJobs = computed(() => {
  if (selectedStatus.value === 'ALL') {
    return jobs.value
  }

  return jobs.value.filter(
    job => job.status === selectedStatus.value
  )
})

const handleSubmitJob = (name: string) => {
  submitJob(name)
  selectedStatus.value = 'ALL'
}
</script>

