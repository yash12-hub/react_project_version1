import ConversationItem from './ConversationItem.jsx'

function ConversationList({
  conversations,
  selectedConversationId,
  onSelectConversation,
}) {
  if (conversations.length === 0) {
    return (
      <div className="p-4 text-center text-xs text-slate-500">
        No conversations available.
      </div>
    )
  }

  return (
    <div
      className="min-h-0 flex-1 overflow-y-auto"
      aria-label="Conversations"
    >
      {conversations.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
          isSelected={conversation.id === selectedConversationId}
          onSelect={onSelectConversation}
        />
      ))}
    </div>
  )
}

export default ConversationList