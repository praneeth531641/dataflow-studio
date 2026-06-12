import { Plus, RefreshCw, Database, Globe, Server } from 'lucide-react'
import { sources } from '../data/dummy'
import StatusBadge from '../components/StatusBadge'

const typeIcon: Record<string, React.ReactNode> = {
  PostgreSQL: <Server size={16} className="text-blue-400" />,
  MySQL: <Server size={16} className="text-orange-400" />,
  MongoDB: <Database size={16} className="text-emerald-400" />,
  'REST API': <Globe size={16} className="text-violet-400" />,
  'S3 / MinIO': <Database size={16} className="text-amber-400" />,
  Web: <Globe size={16} className="text-pink-400" />,
}

export default function Sources() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Sources</h1>
          <p className="text-sm text-gray-400 mt-0.5">Registered data sources and connections</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus size={14} />
          Add Source
        </button>
      </div>

      {/* Source cards */}
      <div className="grid grid-cols-2 gap-4">
        {sources.map(s => (
          <div key={s.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                {typeIcon[s.type] ?? <Database size={16} className="text-gray-400" />}
                <div>
                  <div className="text-sm font-medium text-white">{s.name}</div>
                  <div className="text-xs text-gray-500">{s.type}</div>
                </div>
              </div>
              <StatusBadge status={s.status} />
            </div>

            <div className="space-y-1.5 text-xs text-gray-400">
              <div className="flex justify-between">
                <span>Host</span>
                <span className="text-gray-300 font-mono">{s.host}</span>
              </div>
              <div className="flex justify-between">
                <span>Database</span>
                <span className="text-gray-300 font-mono">{s.database}</span>
              </div>
              <div className="flex justify-between">
                <span>Tables / Collections</span>
                <span className="text-gray-300">{s.tables}</span>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-500">Last sync: {s.lastSync}</span>
              <button className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors">
                <RefreshCw size={12} />
                Sync now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Schema preview hint */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h2 className="text-sm font-medium text-white mb-3">Schema Catalog — Orders DB</h2>
        <div className="grid grid-cols-3 gap-3">
          {['orders', 'customers', 'order_items', 'products', 'payments', 'regions'].map(t => (
            <div key={t} className="bg-gray-800 rounded-lg px-3 py-2 text-xs text-gray-300 font-mono hover:bg-gray-700 cursor-pointer transition-colors">
              {t}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
