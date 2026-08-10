import { Client } from '@stomp/stompjs'

const SOCKET_URL = 'ws://localhost:8081/ws'
const CHAT_TOPIC = '/topic/chat'
const SEND_DESTINATION = '/app/chat.send'

let stompClient = null
let hasConnectedBefore = false

export function connectChatSocket({
  onMessage,
  onStatusChange,
  onError,
}) {
  if (stompClient?.active) {
    return
  }

  onStatusChange('CONNECTING')

  stompClient = new Client({
    brokerURL: SOCKET_URL,
    reconnectDelay: 5000,
    heartbeatIncoming: 10000,
    heartbeatOutgoing: 10000,

    onConnect: () => {
      hasConnectedBefore = true
      onStatusChange('CONNECTED')

      stompClient.subscribe(CHAT_TOPIC, (frame) => {
        try {
          const message = JSON.parse(frame.body)
          onMessage(message)
        } catch (error) {
          onError(error)
        }
      })
    },

    onStompError: (frame) => {
      onStatusChange('ERROR')
      onError(new Error(frame.headers.message ?? 'STOMP error'))
    },

    onWebSocketError: () => {
      onStatusChange('ERROR')
      onError(new Error('WebSocket connection failed'))
    },

    onWebSocketClose: () => {
      if (stompClient?.active && hasConnectedBefore) {
        onStatusChange('RECONNECTING')
        return
      }

      onStatusChange('DISCONNECTED')
    },
  })

  stompClient.activate()
}

export function sendChatMessage(message) {
  if (!stompClient?.connected) {
    throw new Error('Chat WebSocket is not connected')
  }

  stompClient.publish({
    destination: SEND_DESTINATION,
    body: JSON.stringify(message),
  })
}

export async function disconnectChatSocket() {
  if (!stompClient) {
    return
  }

  const clientToDisconnect = stompClient

  stompClient = null
  hasConnectedBefore = false

  await clientToDisconnect.deactivate()
}

export function isChatSocketConnected() {
  return stompClient?.connected ?? false
}
