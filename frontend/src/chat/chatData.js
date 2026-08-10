export const CURRENT_PLAYER = {
  id: 'player-1',
  name: 'Yashwanth',
}

export const INITIAL_CONVERSATIONS = [
  {
    id: 'conversation-1',
    type: 'FRIEND',
    title: 'Arjun',
    participantIds: ['player-1', 'player-2'],
    lastMessage: {
      text: 'Ready for another match?',
      sentAt: '2026-07-30T09:30:00.000Z',
    },
    unreadCount: 2,
  },
  {
    id: 'conversation-2',
    type: 'FRIEND',
    title: 'Meera',
    participantIds: ['player-1', 'player-3'],
    lastMessage: {
      text: 'That final home claim was close.',
      sentAt: '2026-07-29T16:45:00.000Z',
    },
    unreadCount: 0,
  },
  {
    id: 'match-chat-match-123',
    type: 'MATCH',
    matchId: 'match-123',
    title: 'Live Match',
    participantIds: ['player-1', 'player-4'],
    lastMessage: {
      text: 'Good move.',
      sentAt: '2026-07-30T09:35:00.000Z',
    },
    unreadCount: 1,
  },
]

export const INITIAL_MESSAGES = {
  'conversation-1': [
    {
      id: 'message-1',
      conversationId: 'conversation-1',
      senderId: 'player-2',
      senderName: 'Arjun',
      text: 'That was a close game.',
      sentAt: '2026-07-30T09:28:00.000Z',
      status: 'SENT',
    },
    {
      id: 'message-2',
      conversationId: 'conversation-1',
      senderId: 'player-1',
      senderName: 'Yashwanth',
      text: 'The final turn changed everything.',
      sentAt: '2026-07-30T09:29:00.000Z',
      status: 'SENT',
    },
    {
      id: 'message-3',
      conversationId: 'conversation-1',
      senderId: 'player-2',
      senderName: 'Arjun',
      text: 'Ready for another match?',
      sentAt: '2026-07-30T09:30:00.000Z',
      status: 'SENT',
    },
  ],

  'conversation-2': [
    {
      id: 'message-4',
      conversationId: 'conversation-2',
      senderId: 'player-3',
      senderName: 'Meera',
      text: 'That final home claim was close.',
      sentAt: '2026-07-29T16:45:00.000Z',
      status: 'SENT',
    },
  ],

  'match-chat-match-123': [
    {
      id: 'message-5',
      conversationId: 'match-chat-match-123',
      senderId: 'player-4',
      senderName: 'Black Player',
      text: 'Good move.',
      sentAt: '2026-07-30T09:35:00.000Z',
      status: 'SENT',
    },
  ],
}