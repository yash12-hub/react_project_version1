import { useMemo, useState } from 'react'
import {
  CURRENT_PLAYER,
  INITIAL_CONVERSATIONS,
  INITIAL_MESSAGES,
} from '../chatData.js'
import useChatSocket from './useChatSocket.js'

function useChat() {
  const [activeMode, setActiveMode] = useState('FRIEND')

  const [selectedConversationId, setSelectedConversationId] =
    useState('conversation-1')

  const [conversations, setConversations] = useState(
    INITIAL_CONVERSATIONS,
  )

  const [messagesByConversation, setMessagesByConversation] =
    useState(INITIAL_MESSAGES)

  const [draftMessage, setDraftMessage] = useState('')

  function receiveSocketMessage(event) {
    if (
      event.type !== 'CHAT_MESSAGE_SENT' ||
      event.schemaVersion !== 1 ||
      !event.conversationId ||
      !event.messageId ||
      !event.payload
    ) {
      return
    }

    const receivedMessage = {
      id: event.messageId,
      conversationId: event.conversationId,
      senderId: event.payload.senderId,
      senderName: event.payload.senderName,
      text: event.payload.text,
      sentAt: event.serverTimestamp,
      status: 'SENT',
    }

    setMessagesByConversation((currentMessages) => {
      const conversationMessages =
        currentMessages[event.conversationId] ?? []

      const messageAlreadyExists = conversationMessages.some(
        (message) => message.id === receivedMessage.id,
      )

      if (messageAlreadyExists) {
        return currentMessages
      }

      return {
        ...currentMessages,
        [event.conversationId]: [
          ...conversationMessages,
          receivedMessage,
        ],
      }
    })

    setConversations((currentConversations) =>
      currentConversations.map((conversation) => {
        if (conversation.id !== event.conversationId) {
          return conversation
        }

        const isSelected =
          conversation.id === selectedConversationId

        const isOwnMessage =
          receivedMessage.senderId === CURRENT_PLAYER.id

        return {
          ...conversation,
          lastMessage: {
            text: receivedMessage.text,
            sentAt: receivedMessage.sentAt,
          },
          unreadCount:
            isSelected || isOwnMessage
              ? 0
              : conversation.unreadCount + 1,
        }
      }),
    )
  }

  const {
    connectionStatus,
    connectionError,
    sendMessage: sendSocketMessage,
  } = useChatSocket({
    onMessage: receiveSocketMessage,
  })

  const visibleConversations = useMemo(
    () =>
      conversations.filter(
        (conversation) => conversation.type === activeMode,
      ),
    [activeMode, conversations],
  )

  const selectedConversation = useMemo(
    () =>
      visibleConversations.find(
        (conversation) =>
          conversation.id === selectedConversationId,
      ) ?? null,
    [selectedConversationId, visibleConversations],
  )

  const selectedMessages = selectedConversation
    ? messagesByConversation[selectedConversation.id] ?? []
    : []

  function selectConversation(conversationId) {
    setSelectedConversationId(conversationId)

    setConversations((currentConversations) =>
      currentConversations.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              unreadCount: 0,
            }
          : conversation,
      ),
    )
  }

  function changeMode(mode) {
    setActiveMode(mode)

    const firstConversation = conversations.find(
      (conversation) => conversation.type === mode,
    )

    setSelectedConversationId(firstConversation?.id ?? null)

    if (firstConversation) {
      selectConversation(firstConversation.id)
    }
  }

  function sendMessage() {
    if (!selectedConversation) {
      return
    }

    const trimmedMessage = draftMessage.trim()

    if (!trimmedMessage || trimmedMessage.length > 500) {
      return
    }

    const wasSent = sendSocketMessage({
      conversationId: selectedConversation.id,
      senderId: CURRENT_PLAYER.id,
      senderName: CURRENT_PLAYER.name,
      text: trimmedMessage,
    })

    if (wasSent) {
      setDraftMessage('')
    }
  }

  return {
    currentPlayer: CURRENT_PLAYER,
    activeMode,
    conversations: visibleConversations,
    selectedConversation,
    selectedConversationId,
    selectedMessages,
    draftMessage,
    connectionStatus,
    connectionError,
    changeMode,
    selectConversation,
    setDraftMessage,
    sendMessage,
  }
}

export default useChat