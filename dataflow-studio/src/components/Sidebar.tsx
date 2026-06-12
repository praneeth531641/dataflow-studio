import { LayoutDashboard, Database, GitBranch, Network, BarChart3, MessageSquare, Settings, Zap } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'sources', label: 'Sources', icon: Database },
  { id: 'pipelines', label: 'Pipelines', icon: GitBranch },
  { id: 'lineage', label: 'Lineage', icon: Network },
  { id: 'marts', label: 'Data Marts', icon: BarChart3 },
  { id: 'agent', label: 'AI Agent', icon: MessageSquare },
]

interface Props {
  active: string
  onNavigate: (id: string) => void
}

export default function Sidebar({ active, onNavigate }: Props) {
  return (
    <aside className="w-60 bg-gray-950 border-r border-gray-800 flex flex-col h-screen fixed left-0 top-0 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center">
          <Zap size={16} className="text-white" />
        </div>
        <span className="text-white font-semibold text-sm tracking-wide">DataFlow Studio</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {nav.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
              active === id
                ? 'bg-violet-600/20 text-violet-400 border border-violet-600/30'
                : 'text-gray-400 hover:text-white hover:bg-gray-800'
            )}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 border-t border-gray-800 pt-4">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
          <Settings size={16} />
          Settings
        </button>
        <div className="mt-3 px-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-xs text-white font-bold">D</div>
            <span className="text-xs text-gray-400">data-team</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
