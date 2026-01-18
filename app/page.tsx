'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [logs, setLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string>('')

  useEffect(() => {
    fetchLogs()
  }, [])

  const fetchLogs = async () => {
    try {
      const res = await fetch('/api/logs')
      const data = await res.json()
      setLogs(data.logs || [])
    } catch (error) {
      console.error('Error fetching logs:', error)
    }
  }

  const triggerWorkflow = async () => {
    setLoading(true)
    setStatus('Generating video...')
    try {
      const res = await fetch('/api/generate-video', { method: 'POST' })
      const data = await res.json()
      setStatus(data.message || 'Video generated successfully!')
      fetchLogs()
    } catch (error) {
      setStatus('Error generating video')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          <h1 className="text-4xl font-bold text-white mb-2">
            🎬 AI Video Generator Workflow
          </h1>
          <p className="text-gray-300 mb-8">
            Automated short-form videos • Scheduled at 6:00, 6:20, 6:40, and 7:00 PM daily
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold text-white mb-4">⏰ Schedule Status</h2>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>18:00 (6:00 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>18:20 (6:20 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>18:40 (6:40 PM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span>19:00 (7:00 PM)</span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-6 border border-white/10">
              <h2 className="text-xl font-semibold text-white mb-4">🤖 AI Tools</h2>
              <div className="space-y-2 text-gray-300">
                <div>✓ Free AI Text Generation</div>
                <div>✓ Canvas Video Rendering</div>
                <div>✓ Automated YouTube Upload</div>
                <div>✓ Smart Topic Selection</div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <button
              onClick={triggerWorkflow}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Generating Video...' : '🚀 Trigger Workflow Manually'}
            </button>
            {status && (
              <p className="mt-4 text-center text-white bg-white/10 py-2 px-4 rounded-lg">
                {status}
              </p>
            )}
          </div>

          <div className="bg-white/5 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-semibold text-white mb-4">📋 Recent Activity</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-400 text-center py-8">No videos generated yet</p>
              ) : (
                logs.map((log, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 rounded-lg p-4 border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-white font-medium">{log.title}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        log.status === 'success'
                          ? 'bg-green-500/20 text-green-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}>
                        {log.status}
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm mb-2">{log.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>🕒 {new Date(log.timestamp).toLocaleString()}</span>
                      {log.videoUrl && (
                        <a
                          href={log.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300"
                        >
                          📺 View on YouTube
                        </a>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-8 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
            <h3 className="text-yellow-300 font-semibold mb-2">⚙️ Setup Required</h3>
            <p className="text-gray-300 text-sm mb-3">
              To enable YouTube uploads, configure your environment variables:
            </p>
            <ul className="text-gray-400 text-sm space-y-1 list-disc list-inside">
              <li>YOUTUBE_CLIENT_ID - From Google Cloud Console</li>
              <li>YOUTUBE_CLIENT_SECRET - From Google Cloud Console</li>
              <li>YOUTUBE_REFRESH_TOKEN - From OAuth flow</li>
              <li>CRON_SECRET - Secure your cron endpoints</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
