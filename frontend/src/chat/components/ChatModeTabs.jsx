const CHAT_MODES = [
  {
    id: 'FRIEND',
    label: 'Friends',
  },
  {
    id: 'MATCH',
    label: 'Live Match',
  },
]

function ChatModeTabs({ activeMode, onModeChange }) {
  return (
    <div
      className="grid grid-cols-2 border-b border-slate-700"
      role="tablist"
      aria-label="Chat modes"
    >
      {CHAT_MODES.map((mode) => {
        const isActive = activeMode === mode.id

        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onModeChange(mode.id)}
            className={`
              border-b-2 px-3 py-2 text-xs font-black
              uppercase tracking-wider transition-colors
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-inset focus-visible:ring-white
              ${
                isActive
                  ? 'border-white bg-slate-800 text-white'
                  : 'border-transparent bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white'
              }
            `}
          >
            {mode.label}
          </button>
        )
      })}
    </div>
  )
}

export default ChatModeTabs