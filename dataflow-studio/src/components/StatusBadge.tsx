import clsx from 'clsx'

const styles: Record<string, string> = {
  connected: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  fresh: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  running: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  stale: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  paused: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
  error: 'bg-red-500/15 text-red-400 border-red-500/30',
  failed: 'bg-red-500/15 text-red-400 border-red-500/30',
}

const dots: Record<string, string> = {
  connected: 'bg-emerald-400',
  success: 'bg-emerald-400',
  fresh: 'bg-emerald-400',
  running: 'bg-blue-400 animate-pulse',
  warning: 'bg-amber-400',
  stale: 'bg-amber-400',
  paused: 'bg-gray-400',
  error: 'bg-red-400',
  failed: 'bg-red-400',
}

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border', styles[status] ?? 'bg-gray-700 text-gray-300 border-gray-600')}>
      <span className={clsx('w-1.5 h-1.5 rounded-full', dots[status] ?? 'bg-gray-400')} />
      {status}
    </span>
  )
}
