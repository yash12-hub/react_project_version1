function formatMessageTime(timestamp) {
  if (!timestamp) {
    return ''
  }

  return new Intl.DateTimeFormat(undefined, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(timestamp))
}

function MessageBubble({
  message,
  isOwnMessage,
  showSenderName = true,
}) {
  return (
    <article
      className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`
          max-w-[78%] border px-3 py-2
          ${
            isOwnMessage
              ? 'border-slate-600 bg-slate-700 text-white'
              : 'border-slate-700 bg-slate-900 text-slate-100'
          }
        `}
      >
        {!isOwnMessage && showSenderName && (
          <p className="mb-1 text-[10px] font-black uppercase tracking-wider text-cyan-300">
            {message.senderName}
          </p>
        )}

        <p className="whitespace-pre-wrap break-words text-sm leading-5">
          {message.text}
        </p>

        <div
          className={`
            mt-1 flex items-center gap-2 text-[10px]
            ${
              isOwnMessage
                ? 'justify-end text-slate-300'
                : 'justify-start text-slate-500'
            }
          `}
        >
          <time dateTime={message.sentAt}>
            {formatMessageTime(message.sentAt)}
          </time>

          {isOwnMessage && message.status && (
            <span>{message.status}</span>
          )}
        </div>
      </div>
    </article>
  )
}

export default MessageBubble