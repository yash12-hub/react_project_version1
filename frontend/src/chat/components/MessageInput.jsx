const MAX_MESSAGE_LENGTH = 500

function MessageInput({
  value,
  onChange,
  onSend,
  disabled = false,
}) {
  const trimmedValue = value.trim()
  const isOverLimit = value.length > MAX_MESSAGE_LENGTH
  const isSendDisabled =
    disabled || trimmedValue.length === 0 || isOverLimit

  function handleSubmit(event) {
    event.preventDefault()

    if (isSendDisabled) {
      return
    }

    onSend()
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()

      if (!isSendDisabled) {
        onSend()
      }
    }
  }

  const showCharacterCount =
    value.length >= MAX_MESSAGE_LENGTH * 0.8

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-700 bg-slate-900 p-3"
    >
      <div className="flex items-end gap-2">
        <div className="min-w-0 flex-1">
          <label htmlFor="chat-message-input" className="sr-only">
            Message
          </label>

          <textarea
            id="chat-message-input"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            rows={2}
            placeholder={
              disabled
                ? 'Chat is disconnected'
                : 'Message your opponent'
            }
            className="
              block max-h-32 min-h-12 w-full resize-none
              border border-slate-700 bg-slate-950 px-3 py-2
              text-sm leading-5 text-white outline-none
              placeholder:text-slate-600
              focus:border-slate-400 focus:ring-1 focus:ring-slate-400
              disabled:cursor-not-allowed disabled:opacity-60
            "
          />

          {showCharacterCount && (
            <p
              className={`mt-1 text-right text-[10px] ${
                isOverLimit ? 'text-red-300' : 'text-slate-500'
              }`}
            >
              {value.length}/{MAX_MESSAGE_LENGTH}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSendDisabled}
          className="
            h-12 shrink-0 border border-slate-500 bg-slate-100
            px-4 text-xs font-black uppercase tracking-wider
            text-slate-950 transition-colors
            hover:bg-white
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-white
            disabled:cursor-not-allowed disabled:border-slate-700
            disabled:bg-slate-800 disabled:text-slate-500
          "
        >
          Send
        </button>
      </div>
    </form>
  )
}

export default MessageInput