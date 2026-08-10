const STATUS_CONFIG = {
  CONNECTED: {
    label: 'Connected',
    dotClassName: 'bg-emerald-400',
    textClassName: 'text-slate-300',
  },
  CONNECTING: {
    label: 'Connecting',
    dotClassName: 'bg-cyan-400',
    textClassName: 'text-cyan-300',
  },
  RECONNECTING: {
    label: 'Reconnecting',
    dotClassName: 'bg-amber-400',
    textClassName: 'text-amber-300',
  },
  DISCONNECTED: {
    label: 'Disconnected',
    dotClassName: 'bg-slate-500',
    textClassName: 'text-slate-400',
  },
  ERROR: {
    label: 'Connection error',
    dotClassName: 'bg-red-400',
    textClassName: 'text-red-300',
  },
}

function ConnectionStatus({ status = 'DISCONNECTED' }) {
  const statusConfig =
    STATUS_CONFIG[status] ?? STATUS_CONFIG.DISCONNECTED

  return (
    <div
      className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider ${statusConfig.textClassName}`}
      role="status"
      aria-label={`Chat connection: ${statusConfig.label}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${statusConfig.dotClassName}`}
        aria-hidden="true"
      />

      <span>{statusConfig.label}</span>
    </div>
  )
}

export default ConnectionStatus