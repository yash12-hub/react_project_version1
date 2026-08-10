import UnreadBadge from './UnreadBadge.jsx'

function formatTime(timestamp) {
  if (!timestamp) {
    return ''
  }

  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

function ConversationItem({
  conversation,
  isSelected,
  onSelect,
}) {
  const isMatchConversation = conversation.type === 'MATCH'
  const lastMessage = conversation.lastMessage

  return (
    <button
      type="button"
      onClick={() => onSelect(conversation.id)}
      aria-pressed={isSelected}
      className={`
        grid w-full grid-cols-[36px_minmax(0,1fr)_auto]
        items-center gap-3 border-l-2 border-b border-b-slate-800
        px-3 py-3 text-left transition-colors
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-inset focus-visible:ring-white
        ${
          isSelected
            ? 'border-l-white bg-slate-800'
            : 'border-l-transparent bg-slate-900 hover:bg-slate-800/70'
        }
      `}
    >
      <span
        className={`
          flex h-9 w-9 items-center justify-center
          border text-sm font-black uppercase
          ${
            isMatchConversation
              ? 'border-slate-500 bg-slate-950 text-white'
              : 'border-slate-700 bg-slate-800 text-slate-200'
          }
        `}
        aria-hidden="true"
      >
        {conversation.title.charAt(0)}
      </span>

      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="truncate text-sm font-bold text-slate-100">
            {conversation.title}
          </span>

          {isMatchConversation && (
            <span className="shrink-0 text-[9px] font-black uppercase tracking-wider text-cyan-300">
              Live
            </span>
          )}
        </span>

        <span className="mt-1 block truncate text-xs text-slate-400">
          {lastMessage?.text ?? 'No messages yet'}
        </span>
      </span>

      <span className="flex min-w-10 flex-col items-end gap-2">
        <span className="text-[10px] text-slate-500">
          {formatTime(lastMessage?.sentAt)}
        </span>

        <UnreadBadge count={conversation.unreadCount} />
      </span>
    </button>
  )
}

export default ConversationItem