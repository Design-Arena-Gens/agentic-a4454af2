export interface VideoLog {
  timestamp: string
  title: string
  description: string
  status: 'success' | 'failed'
  videoUrl?: string
  error?: string
}

const MAX_LOGS = 100
let logs: VideoLog[] = []

export function addLog(log: VideoLog) {
  logs.unshift(log)
  if (logs.length > MAX_LOGS) {
    logs = logs.slice(0, MAX_LOGS)
  }
}

export function getLogs(): VideoLog[] {
  return logs
}

export function clearLogs() {
  logs = []
}
