function MatchLogModal({
  isOpen,
  matchLog,
  onClose,
  onCopy,
}) {
  if (!isOpen) return null

  const recentLogs = [...matchLog].reverse()

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4">
      <div className="flex max-h-[85vh] w-full max-w-3xl flex-col rounded-2xl border border-slate-700 bg-slate-950 p-4 shadow-2xl">
        <div className="mb-3 flex items-center justify-between gap-3">
          <div>
            <div className="text-xl font-black text-amber-300">
              Match Log
            </div>

            <div className="text-xs text-slate-400">
              {matchLog.length} recorded event{matchLog.length === 1 ? '' : 's'}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onCopy}
              className="rounded-lg bg-cyan-500 px-3 py-2 text-xs font-black text-black hover:bg-cyan-400"
            >
              Copy
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-slate-800 px-3 py-2 text-xs font-black text-white hover:bg-slate-700"
            >
              Close
            </button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto rounded-xl bg-slate-900 p-3">
          {recentLogs.length === 0 && (
            <div className="rounded bg-slate-950 p-3 text-sm text-slate-400">
              No events recorded yet.
            </div>
          )}

          <div className="flex flex-col gap-2">
            {recentLogs.map(entry => (
              <div
                key={entry.id}
                className="rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm text-slate-200"
              >
                <div className="mb-1 flex items-center justify-between gap-2 text-[11px] text-slate-500">
                  <span>
                    #{entry.number} · Turn {entry.turn} · {entry.type}
                  </span>

                  <span>
                    {entry.phase}
                  </span>
                </div>

                <div className="leading-snug">
                  {entry.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default MatchLogModal
