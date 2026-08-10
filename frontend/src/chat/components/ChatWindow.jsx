import ChatHeader from './ChatHeader.jsx'
import EmptyChatState from './EmptyChatState.jsx'
import MessageInput from './MessageInput.jsx'
import MessageList from './MessageList.jsx'

function ChatWindow({
  activeMode,
  conversation,
  messages,
  currentPlayerId,
  draftMessage,
  connectionStatus = 'CONNECTED',
  onDraftChange,
  onSendMessage,
  onBackToBoard,
}) {
  if (!conversation) {
    return <EmptyChatState mode={activeMode} />
  }

  const isInputDisabled = connectionStatus !== 'CONNECTED'

  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col bg-slate-950">
      <ChatHeader
        conversation={conversation}
        connectionStatus={connectionStatus}
        onBackToBoard={onBackToBoard}
      />

      <MessageList
        messages={messages}
        currentPlayerId={currentPlayerId}
      />

      <MessageInput
        value={draftMessage}
        onChange={onDraftChange}
        onSend={onSendMessage}
        disabled={isInputDisabled}
      />
    </section>
  )
}

export default ChatWindow