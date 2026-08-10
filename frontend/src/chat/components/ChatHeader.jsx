import ConnectionStatus from './ConnectionStatus.jsx'

function ChatHeader({
  conversation,
  connectionStatus = 'DISCONNECTED',
  onBackToBoard,
}) {
  const isMatchConversation = conversation.type === 'MATCH'

  return (
    <header className="flex items-center justify-between gap-3 border-b border-slate-700 bg-slate-900 px-4 py-3">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`
              h-3 w-3 shrink-0 border
              ${
                isMatchConversation
                  ? 'border-slate-400 bg-slate-950'
                  : 'border-slate-500 bg-slate-300'
              }
            `}
            aria-hidden="true"
          />

          <h2 className="truncate text-sm font-black text-white">
            {conversation.title}
          </h2>
        </div>

        <div className="mt-1">
          <ConnectionStatus status={connectionStatus} />
        </div>
      </div>

      {isMatchConversation && onBackToBoard && (
        <button
          type="button"
          onClick={onBackToBoard}
          className="
            shrink-0 border border-slate-600 bg-slate-950
            px-3 py-2 text-xs font-bold uppercase tracking-wider
            text-slate-300 transition-colors
            hover:border-white hover:text-white
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-white
          "
        >
          Back to Board
        </button>
      )}
    </header>
  )
}

export default ChatHeader