import ChatModeTabs from './ChatModeTabs.jsx'
import ConversationList from './ConversationList.jsx'

function ChatSidebar({
  activeMode,
  conversations,
  selectedConversationId,
  onModeChange,
  onSelectConversation,
}) {
  return (
    <aside className="flex min-h-0 w-full flex-col border-r border-slate-700 bg-slate-900 md:w-80">
      <div className="border-b border-slate-700 px-3 py-3">
        <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">
          Communications
        </p>

        <h2 className="mt-1 text-base font-black text-white">
          Chat
        </h2>
      </div>

      <ChatModeTabs
        activeMode={activeMode}
        onModeChange={onModeChange}
      />

      <ConversationList
        conversations={conversations}
        selectedConversationId={selectedConversationId}
        onSelectConversation={onSelectConversation}
      />
    </aside>
  )
}

export default ChatSidebar