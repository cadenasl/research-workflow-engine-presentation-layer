
export type JobStatus =
  | 'PENDING'
  | 'RUNNING'
  | 'COMPLETED'
  | 'FAILED'

export interface Job {
  id: string
  name: string
  status: JobStatus
  createdAt: string
}
