const draftingLesson = {
  id: 'drafting',
  number: 3,
  title: 'Drafting Your Army',
  shortTitle: 'Drafting',
  duration: '3 min',
  category: 'SETUP',
  icon: '⚄',
  summary:
    'Learn how random tiers and independent piece selections build both armies.',
  sections: [
    {
      heading: 'A tier is selected first',
      text:
        'Every draft roll begins by randomly selecting one available tier, such as S, A, B, C, or D.',
    },
    {
      heading: 'Both sides use the same tier',
      text:
        'White and Black receive pieces from the same selected tier for that roll.',
    },
    {
      heading: 'Pieces are selected independently',
      text:
        'After the tier is selected, White and Black independently receive a random allowed piece from that tier.',
    },
    {
      heading: 'Eight draft results',
      text:
        'Drafting continues until both players have the required eight draft entries. Combo entries later expand into multiple units.',
    },
  ],
  keyPoints: [
    'The selected tier is shared for each roll.',
    'The selected piece is independently random for each player.',
    'Soldier represents a combo of 3 units.',
    'Snake represents a combo of 4 units.',
    'Bull represents a combo of 2 units.',
    'Ready is unavailable until the draft is complete.',
  ],
  exercise: {
    type: 'DRAFT_ROLL',
    instruction:
      'Perform a sample draft roll to see how one tier supplies both sides.',
    successMessage:
      'Good! Both sides used the same tier but received independent pieces.',
  },
}

export default draftingLesson