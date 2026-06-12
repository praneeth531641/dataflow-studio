import { Activity, Database, GitBranch, BarChart3, CheckCircle, TrendingUp } from 'lucide-react'
import { stats, pipelines, runLogs } from '../data/dummy'
import StatusBadge from '../components/StatusBadge'

const statCards = [
  { label: 'Active Pipelines', value: stats.activePipelines, icon: GitBranch, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { label: 'Sources Connected', value: stats.sourcesConnected, icon: Database, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Data Marts', value: stats.dataMarts, icon: BarChart3, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'Rows Today', value: stats.rowsProcessedToday, icon: TrendingUp, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { label: 'Total Runs', value: stats.totalRuns, icon: Activity, color: 'text-pink-400', bg: 'bg-pink-500/10' },
  { label: 'Success Rate', value: `${stats.avgSuccessRate}%`, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
]

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-white">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-0.5">System overview and recent activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center`}>
              <Icon size={18} className={color} />
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{value}</div>
              <div className="text-xs text-gray-400">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Pipeline status */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="text-sm font-medium text-white mb-3">Pipeline Status</h2>
          <div className="space-y-2">
            {pipelines.map(p => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <div>
                  <div className="text-sm text-white">{p.name}</div>
                  <div className="text-xs text-gray-500">{p.schedule} · Last: {p.lastRun}</div>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </div>
        </div>

        {/* Recent runs */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <h2 className="text-sm font-medium text-white mb-3">Recent Runs</h2>
          <div className="space-y-2">
            {runLogs.map(r => (
              <div key={r.id} className="flex items-start gap-3 py-2 border-b border-gray-800 last:border-0">
                <StatusBadge status={r.status} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{r.pipeline}</div>
                  <div className="text-xs text-gray-500 truncate">{r.message}</div>
                </div>
                <div className="text-xs text-gray-500 shrink-0">{r.started}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Agent hint */}
      <div className="bg-violet-600/10 border border-violet-600/30 rounded-xl p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg bg-violet-600/20 flex items-center justify-center">
          <Activity size={18} className="text-violet-400" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-violet-300">AI Agent is active</div>
          <div className="text-xs text-gray-400">1 issue detected — Product Catalog Sync failed. Open AI Agent to investigate.</div>
        </div>
        <span className="text-xs text-violet-400 cursor-pointer hover:underline">View →</span>
      </div>
    </div>
  )
}
