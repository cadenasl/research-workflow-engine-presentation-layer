
<script setup lang="ts">
const jobName = ref('')

const emit = defineEmits<{
  submit: [name: string]
}>()

const isValid = computed(() => jobName.value.trim().length > 0)

const handleSubmit = () => {
  if (!isValid.value) return

  emit('submit', jobName.value.trim())

  jobName.value = ''
}
</script>

<template>
  <section
    class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
  >
    <h3 class="text-lg font-semibold text-slate-900">
      Submit New Job
    </h3>

    <p class="mt-1 text-sm text-slate-500">
      Create a new background processing task.
    </p>

    <form
      class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end"
      @submit.prevent="handleSubmit"
    >
      <div class="flex-1">
        <label
          for="job-name"
          class="mb-2 block text-sm font-medium text-slate-700"
        >
          Job Name
        </label>

        <input
          id="job-name"
          v-model="jobName"
          type="text"
          placeholder="e.g. File Transfer"
          maxlength="100"
          required
          class="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      <button
        type="submit"
        :disabled="!isValid"
        class="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        + Submit Job
      </button>
    </form>
  </section>
</template>
