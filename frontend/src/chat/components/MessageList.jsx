import { useEffect, useRef } from 'react'
import MessageBubble from './MessageBubble.jsx'

function MessageList({
  messages,
  currentPlayerId,
}) {
  const messageEndRef = useRef(null)

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end',
    })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-6 text-center">
        <p className="text-sm text-slate-500">
          No messages yet. Start the conversation.
        </p>
      </div>
    )
  }

  return (
    <div
      className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto bg-slate-950 p-4"
      aria-label="Message history"
      aria-live="polite"
    >
      {messages.map((message, index) => {
        const previousMessage = messages[index - 1]

        const isOwnMessage =
          message.senderId === currentPlayerId

        const showSenderName =
          !previousMessage ||
          previousMessage.senderId !== message.senderId

        return (
          <MessageBubble
            key={message.id}
            message={message}
            isOwnMessage={isOwnMessage}
            showSenderName={showSenderName}
          />
        )
      })}

      <div ref={messageEndRef} aria-hidden="true" />
    </div>
  )
}

export default MessageList
