import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Sources from './pages/Sources'
import Pipelines from './pages/Pipelines'
import Lineage from './pages/Lineage'
import DataMarts from './pages/DataMarts'
import AgentChat from './pages/AgentChat'

const pages: Record<string, React.ReactNode> = {
  dashboard: <Dashboard />,
  sources: <Sources />,
  pipelines: <Pipelines />,
  lineage: <Lineage />,
  marts: <DataMarts />,
  agent: <AgentChat />,
}

export default function App() {
  const [page, setPage] = useState('dashboard')

  return (
    <div className="bg-gray-950 min-h-screen flex text-sm">
      <Sidebar active={page} onNavigate={setPage} />
      <main className="ml-60 flex-1 overflow-auto">
        {pages[page]}
      </main>
    </div>
  )
}
