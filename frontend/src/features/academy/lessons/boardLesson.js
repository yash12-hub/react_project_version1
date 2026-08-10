const boardLesson = {
  id: 'board',
  number: 2,
  title: 'Understanding the Board',
  shortTitle: 'The Board',
  duration: '3 min',
  category: 'BEGINNER',
  icon: '▦',
  summary:
    'Learn about files, ranks, launch pads, support rows, and homes.',
  sections: [
    {
      heading: 'Files and ranks',
      text:
        'Every square has a file letter and rank number. Together they form coordinates such as e1, d5, or f10.',
    },
    {
      heading: 'Launch pads',
      text:
        'White normal pieces enter from d0, e0, and f0. Black normal pieces enter from d10, e10, and f10.',
    },
    {
      heading: 'Support rows',
      text:
        'White support units begin on rank 1. Black support units begin on rank 9.',
    },
    {
      heading: 'Homes',
      text:
        'The central squares d5, e5, and f5 are used for home locations. Homes are central to claiming and scoring.',
    },
  ],
  keyPoints: [
    'White begins from the lower side of the board.',
    'Black begins from the upper side of the board.',
    'Launch pads are used for normal spawning.',
    'Support units use the support rows.',
    'Homes appear in the central area.',
  ],
  exercise: {
    type: 'SELECT_SQUARE',
    instruction: 'Select the highlighted central square e5.',
    successMessage: 'Correct! e5 is one of the central home squares.',
    targetSquare: 'e5',
    highlightedSquares: ['d5', 'e5', 'f5'],
    pieces: [],
  },
}

export default boardLesson