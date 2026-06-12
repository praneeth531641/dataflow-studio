import { Plus, Play, Pause, RotateCcw, ChevronRight } from 'lucide-react'
import { pipelines, runLogs } from '../data/dummy'
import StatusBadge from '../components/StatusBadge'

export default function Pipelines() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Pipelines</h1>
          <p className="text-sm text-gray-400 mt-0.5">ETL and ELT pipeline management</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus size={14} />
          New Pipeline
        </button>
      </div>

      {/* Pipeline table */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-xs text-gray-500 uppercase tracking-wider">
              <th className="text-left px-4 py-3">Name</th>
              <th className="text-left px-4 py-3">Type</th>
              <th className="text-left px-4 py-3">Source → Dest</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Schedule</th>
              <th className="text-left px-4 py-3">Last Run</th>
              <th className="text-left px-4 py-3">Rows</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pipelines.map(p => (
              <tr key={p.id} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/50 transition-colors">
                <td className="px-4 py-3">
                  <span className="text-white font-medium">{p.name}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded ${p.type === 'ELT' ? 'bg-blue-500/15 text-blue-400' : 'bg-violet-500/15 text-violet-400'}`}>
                    {p.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 text-xs font-mono">
                  {p.source} <ChevronRight size={10} className="inline" /> {p.destination}
                </td>
                <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                <td className="px-4 py-3 text-gray-400 text-xs">{p.schedule}</td>
                <td className="px-4 py-3 text-gray-400 text-xs">{p.lastRun}</td>
                <td className="px-4 py-3 text-gray-300 text-xs">{p.rows > 0 ? p.rows.toLocaleString() : '—'}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {p.status === 'running' || p.status === 'success' ? (
                      <button className="text-gray-400 hover:text-amber-400 transition-colors"><Pause size={14} /></button>
                    ) : (
                      <button className="text-gray-400 hover:text-emerald-400 transition-colors"><Play size={14} /></button>
                    )}
                    <button className="text-gray-400 hover:text-white transition-colors"><RotateCcw size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Run Logs */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h2 className="text-sm font-medium text-white mb-3">Run Logs</h2>
        <div className="space-y-2">
          {runLogs.map(r => (
            <div key={r.id} className="flex items-center gap-3 bg-gray-800/50 rounded-lg px-3 py-2 text-xs">
              <StatusBadge status={r.status} />
              <span className="text-gray-300 font-medium w-44 shrink-0 truncate">{r.pipeline}</span>
              <span className="text-gray-500">{r.started}</span>
              <span className="text-gray-500">{r.duration}</span>
              <span className="text-gray-400 flex-1 truncate">{r.message}</span>
              {r.rows > 0 && <span className="text-gray-400 shrink-0">{r.rows.toLocaleString()} rows</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
