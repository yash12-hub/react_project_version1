const spawningLesson = {
  id: 'spawning',
  number: 5,
  title: 'Support and Spawning',
  shortTitle: 'Spawning',
  duration: '4 min',
  category: 'SETUP',
  icon: '⬆',
  summary:
    'Place support units and bring the front piece of your queue onto the board.',
  sections: [
    {
      heading: 'Initial support',
      text:
        'Support and combo units are placed during the initial-support phase on their side’s support row.',
    },
    {
      heading: 'Combo expansion',
      text:
        'A combo draft result expands into its individual units during setup. Soldier creates 3 units, Snake creates 4, and Bull creates 2.',
    },
    {
      heading: 'Normal spawning',
      text:
        'Normal pieces enter through launch pads. The piece at the front of the queue is the next piece available to spawn.',
    },
    {
      heading: 'Occupied spawn squares',
      text:
        'A friendly occupied square cannot be used. An enemy piece on a valid spawn square may be captured when the spawn rules permit it.',
    },
  ],
  keyPoints: [
    'Queue order matters.',
    'Support units use support rows.',
    'Normal pieces use launch pads.',
    'The front queue entry spawns first.',
    'Unused support units return to the bench if no valid square remains.',
  ],
  exercise: {
  type: 'SPAWN_PIECE',
  instruction:
    'The front White queue piece is a Horse. Choose one of the highlighted White launch pads to place it on the board.',
  successMessage:
    'Correct! The Horse entered the board through a White launch pad.',
  targetSquare: null,
  highlightedSquares: ['d0', 'e0', 'f0'],
  pieces: [],
  spawnPiece: {
    id: 'tutorial-white-horse',
    type: 'HORSE',
    color: 'WHITE',
    square: null,
    powerUsed: false,
  },
},
}

export default spawningLesson