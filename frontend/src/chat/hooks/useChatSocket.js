import { useEffect, useRef, useState } from 'react'
import {
  connectChatSocket,
  disconnectChatSocket,
  sendChatMessage,
} from '../services/chatSocket.js'

function useChatSocket({ onMessage }) {
  const [connectionStatus, setConnectionStatus] =
    useState('DISCONNECTED')

  const [connectionError, setConnectionError] =
    useState(null)

  const onMessageRef = useRef(onMessage)

  useEffect(() => {
    onMessageRef.current = onMessage
  }, [onMessage])

  useEffect(() => {
    connectChatSocket({
      onMessage: (message) => {
        onMessageRef.current?.(message)
      },

      onStatusChange: (status) => {
        setConnectionStatus(status)

        if (status === 'CONNECTED') {
          setConnectionError(null)
        }
      },

      onError: (error) => {
        console.error('Chat WebSocket error:', error)
        setConnectionError(error.message)
      },
    })

    return () => {
      disconnectChatSocket().catch((error) => {
        console.error('Failed to disconnect Chat WebSocket:', error)
      })
    }
  }, [])

  function sendMessage(message) {
    try {
      sendChatMessage(message)
      return true
    } catch (error) {
      console.error('Failed to send Chat message:', error)
      setConnectionError(error.message)
      return false
    }
  }

  return {
    connectionStatus,
    connectionError,
    sendMessage,
  }
}

export default useChatSocket