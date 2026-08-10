import ChatSidebar from './components/ChatSidebar.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import useChat from './hooks/useChat.js'

function ChatPage({ onBackToBoard }) {
  const chat = useChat()

  return (
    <main className="min-h-screen bg-slate-950 p-3 text-white md:p-5">
      <section className="mx-auto flex h-[calc(100vh-24px)] max-w-7xl overflow-hidden border border-slate-700 bg-slate-900 md:h-[calc(100vh-40px)]">
        <ChatSidebar
          activeMode={chat.activeMode}
          conversations={chat.conversations}
          selectedConversationId={chat.selectedConversationId}
          onModeChange={chat.changeMode}
          onSelectConversation={chat.selectConversation}
        />

        <ChatWindow
          activeMode={chat.activeMode}
          conversation={chat.selectedConversation}
          messages={chat.selectedMessages}
          currentPlayerId={chat.currentPlayer.id}
          draftMessage={chat.draftMessage}
          connectionStatus={chat.connectionStatus}
          onDraftChange={chat.setDraftMessage}
          onSendMessage={chat.sendMessage}
          onBackToBoard={onBackToBoard}
        />
      </section>
    </main>
  )
}

export default ChatPage