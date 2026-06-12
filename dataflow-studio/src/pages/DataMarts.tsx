import { Plus, RefreshCw, Table2 } from 'lucide-react'
import { marts } from '../data/dummy'
import StatusBadge from '../components/StatusBadge'

const sampleRows = [
  { region: 'North America', product: 'Pro Plan', revenue: '$142,300', orders: 1204, date: '2025-06-11' },
  { region: 'Europe', product: 'Enterprise', revenue: '$98,500', orders: 438, date: '2025-06-11' },
  { region: 'APAC', product: 'Pro Plan', revenue: '$67,200', orders: 892, date: '2025-06-11' },
  { region: 'North America', product: 'Starter', revenue: '$34,100', orders: 3401, date: '2025-06-11' },
  { region: 'LATAM', product: 'Pro Plan', revenue: '$21,400', orders: 221, date: '2025-06-11' },
]

export default function DataMarts() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Data Marts</h1>
          <p className="text-sm text-gray-400 mt-0.5">Curated business-ready datasets</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium rounded-lg transition-colors">
          <Plus size={14} />
          Create Mart
        </button>
      </div>

      {/* Mart cards */}
      <div className="grid grid-cols-2 gap-4">
        {marts.map(m => (
          <div key={m.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-sm font-mono font-medium text-emerald-400">{m.name}</div>
                <div className="text-xs text-gray-400 mt-0.5">{m.description}</div>
              </div>
              <StatusBadge status={m.status} />
            </div>

            <div className="flex flex-wrap gap-1.5 my-3">
              {m.tables.map(t => (
                <span key={t} className="text-xs font-mono bg-gray-800 text-gray-300 px-2 py-0.5 rounded flex items-center gap-1">
                  <Table2 size={10} />
                  {t}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-800">
              <span>{m.rowCount} rows</span>
              <span>Fresh: {m.freshness}</span>
              <span>{m.owner}</span>
              <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                <RefreshCw size={11} /> Refresh
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Data preview */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-800 flex items-center justify-between">
          <h2 className="text-sm font-medium text-white">Preview — <span className="font-mono text-emerald-400">mart.sales</span></h2>
          <span className="text-xs text-gray-500">Showing 5 of 4.2M rows</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-800 text-gray-500 uppercase tracking-wider">
                {['region', 'product', 'revenue', 'orders', 'date'].map(col => (
                  <th key={col} className="text-left px-4 py-2 font-mono">{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleRows.map((row, i) => (
                <tr key={i} className="border-b border-gray-800 last:border-0 hover:bg-gray-800/40">
                  <td className="px-4 py-2 text-gray-300">{row.region}</td>
                  <td className="px-4 py-2 text-gray-300">{row.product}</td>
                  <td className="px-4 py-2 text-emerald-400 font-mono">{row.revenue}</td>
                  <td className="px-4 py-2 text-gray-300">{row.orders.toLocaleString()}</td>
                  <td className="px-4 py-2 text-gray-500 font-mono">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
