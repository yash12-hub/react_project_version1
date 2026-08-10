function EmptyChatState({ mode = 'FRIEND' }) {
  const isMatchMode = mode === 'MATCH'

  return (
    <section
      className="flex min-h-64 flex-1 items-center justify-center bg-slate-950 p-6 text-center"
      aria-labelledby="empty-chat-title"
    >
      <div className="max-w-sm">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-600">
          {isMatchMode ? 'Match Communication' : 'Player Communication'}
        </p>

        <h2
          id="empty-chat-title"
          className="mt-2 text-lg font-black text-white"
        >
          {isMatchMode
            ? 'No active match chat'
            : 'Select a conversation'}
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-400">
          {isMatchMode
            ? 'Live chat becomes available when an active match conversation is selected.'
            : 'Choose a player from the conversation list to view your messages.'}
        </p>
      </div>
    </section>
  )
}

export default EmptyChatState