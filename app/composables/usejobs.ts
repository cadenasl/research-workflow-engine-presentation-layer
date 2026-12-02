
import type { Job } from '~/types/job'

export const useJobs = () => {
  const jobs = useState<Job[]>('jobs', () => [
    {
      id: 'job-001',
      name: 'File Transfer',
      status: 'COMPLETED',
      createdAt: '2026-12-02T10:00:00Z',
    },
    {
      id: 'job-002',
      name: 'Data Validation',
      status: 'RUNNING',
      createdAt: '2026-12-02T10:05:00Z',
    },
    {
      id: 'job-003',
      name: 'Checksum Verification',
      status: 'FAILED',
      createdAt: '2026-12-02T10:10:00Z',
    },
    {
      id: 'job-004',
      name: 'Metadata Extraction',
      status: 'PENDING',
      createdAt: '2026-12-02T10:15:00Z',
    },
    {
      id: 'job-005',
      name: 'File Transfer',
      status: 'COMPLETED',
      createdAt: '2026-12-02T10:20:00Z',
    },
  ])

  const stats = computed(() => ({
    total: jobs.value.length,
    pending: jobs.value.filter(
      job => job.status === 'PENDING'
    ).length,
    running: jobs.value.filter(
      job => job.status === 'RUNNING'
    ).length,
    completed: jobs.value.filter(
      job => job.status === 'COMPLETED'
    ).length,
    failed: jobs.value.filter(
      job => job.status === 'FAILED'
    ).length,
  }))

  
const submitJob = (name: string) => {
  const normalizedName = name.trim()

  if (!normalizedName || normalizedName.length > 100) {
    return
  }

  jobs.value.unshift({
    id: crypto.randomUUID(),
    name: normalizedName,
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  })
}

  return {
    jobs,
    stats,
    submitJob,
  }
}
