import ReactFlow, { Background, Controls, type Node, type Edge } from 'reactflow'
import 'reactflow/dist/style.css'

const zoneColor: Record<string, { bg: string; border: string; text: string }> = {
  source: { bg: '#1e293b', border: '#3b82f6', text: '#93c5fd' },
  bronze: { bg: '#1c1917', border: '#d97706', text: '#fcd34d' },
  silver: { bg: '#1e293b', border: '#64748b', text: '#cbd5e1' },
  gold: { bg: '#14532d', border: '#16a34a', text: '#86efac' },
}

const rawNodes = [
  { id: 'n1', type: 'source', label: 'orders_prod.orders', x: 40, y: 60 },
  { id: 'n2', type: 'source', label: 'orders_prod.customers', x: 40, y: 200 },
  { id: 'n3', type: 'source', label: 'crm_db.contacts', x: 40, y: 340 },
  { id: 'n4', type: 'bronze', label: 'bronze.raw_orders', x: 260, y: 60 },
  { id: 'n5', type: 'bronze', label: 'bronze.raw_customers', x: 260, y: 200 },
  { id: 'n6', type: 'bronze', label: 'bronze.raw_contacts', x: 260, y: 340 },
  { id: 'n7', type: 'silver', label: 'silver.orders_clean', x: 480, y: 60 },
  { id: 'n8', type: 'silver', label: 'silver.customers_clean', x: 480, y: 200 },
  { id: 'n9', type: 'silver', label: 'silver.contacts_clean', x: 480, y: 340 },
  { id: 'n10', type: 'gold', label: 'mart.sales', x: 700, y: 130 },
  { id: 'n11', type: 'gold', label: 'mart.customer_ltv', x: 700, y: 270 },
]

const rawEdges = [
  { id: 'e1', source: 'n1', target: 'n4' },
  { id: 'e2', source: 'n2', target: 'n5' },
  { id: 'e3', source: 'n3', target: 'n6' },
  { id: 'e4', source: 'n4', target: 'n7' },
  { id: 'e5', source: 'n5', target: 'n8' },
  { id: 'e6', source: 'n6', target: 'n9' },
  { id: 'e7', source: 'n7', target: 'n10' },
  { id: 'e8', source: 'n8', target: 'n10' },
  { id: 'e9', source: 'n8', target: 'n11' },
  { id: 'e10', source: 'n9', target: 'n11' },
]

const nodes: Node[] = rawNodes.map(n => ({
  id: n.id,
  position: { x: n.x, y: n.y },
  data: { label: n.label },
  style: {
    background: zoneColor[n.type].bg,
    border: `1px solid ${zoneColor[n.type].border}`,
    color: zoneColor[n.type].text,
    borderRadius: 8,
    padding: '8px 12px',
    fontSize: 11,
    fontFamily: 'monospace',
    minWidth: 160,
  },
}))

const edges: Edge[] = rawEdges.map(e => ({
  ...e,
  style: { stroke: '#374151', strokeWidth: 1.5 },
  animated: e.source.startsWith('n') && parseInt(e.source.replace('n', '')) <= 3,
}))

const zones = [
  { label: 'Sources', color: 'text-blue-400', dot: 'bg-blue-400' },
  { label: 'Bronze (Raw)', color: 'text-amber-400', dot: 'bg-amber-400' },
  { label: 'Silver (Staged)', color: 'text-slate-400', dot: 'bg-slate-400' },
  { label: 'Gold (Mart)', color: 'text-emerald-400', dot: 'bg-emerald-400' },
]

export default function Lineage() {
  return (
    <div className="p-6 space-y-4 h-full flex flex-col">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-white">Lineage</h1>
          <p className="text-sm text-gray-400 mt-0.5">End-to-end data flow from source to mart</p>
        </div>
        <div className="flex items-center gap-4">
          {zones.map(z => (
            <div key={z.label} className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${z.dot}`} />
              <span className={`text-xs ${z.color}`}>{z.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 bg-gray-900 border border-gray-800 rounded-xl overflow-hidden" style={{ height: 520 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background color="#1f2937" gap={24} />
          <Controls className="bg-gray-800 border-gray-700" />
        </ReactFlow>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
        <h2 className="text-sm font-medium text-white mb-2">Column-Level Lineage — mart.sales.total_revenue</h2>
        <div className="flex items-center gap-2 text-xs text-gray-400 flex-wrap">
          <span className="font-mono bg-gray-800 px-2 py-1 rounded text-blue-300">orders.amount</span>
          <span>+</span>
          <span className="font-mono bg-gray-800 px-2 py-1 rounded text-blue-300">payments.discount</span>
          <span>→</span>
          <span className="font-mono bg-gray-800 px-2 py-1 rounded text-amber-300">bronze.raw_orders.revenue</span>
          <span>→</span>
          <span className="font-mono bg-gray-800 px-2 py-1 rounded text-slate-300">silver.orders_clean.net_revenue</span>
          <span>→</span>
          <span className="font-mono bg-gray-800 px-2 py-1 rounded text-emerald-300">mart.sales.total_revenue</span>
        </div>
      </div>
    </div>
  )
}
