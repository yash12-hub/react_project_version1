const movementLesson = {
  id: 'movement',
  number: 4,
  title: 'Movement and Captures',
  shortTitle: 'Movement',
  duration: '4 min',
  category: 'GAMEPLAY',
  icon: '➜',
  summary:
    'Select pieces, read legal targets, move, and capture enemy pieces.',
  sections: [
    {
      heading: 'Select a piece',
      text:
        'During your turn, select one of your active pieces. Its legal destinations are highlighted on the board.',
    },
    {
      heading: 'Move to an empty square',
      text:
        'A movement target lets the selected piece travel to an available empty square.',
    },
    {
      heading: 'Capture an enemy',
      text:
        'A capture target contains an enemy piece. Completing the move removes that enemy from the square and returns it to its owner’s bench according to the game rules.',
    },
    {
      heading: 'Every piece is different',
      text:
        'Pieces may slide, leap, move directionally, or use special powers. Always check the Piece Library when learning a new unit.',
    },
  ],
  keyPoints: [
    'Only the acting side may select a piece.',
    'Highlighted squares represent legal actions.',
    'Friendly pieces cannot normally be captured.',
    'Some pieces can jump while others are blocked.',
    'Special restrictions may remove otherwise reachable squares.',
  ],
  exercise: {
  type: 'MOVE_PIECE',
  instruction:
    'Select the White Warrior on e4. Study all its natural legal moves, then move it to e5.',
  successMessage:
    'Great! You selected the Warrior, viewed its natural movement, and moved it to e5.',
  actingColor: 'WHITE',
  targetSquare: 'e5',
  pieces: [
    {
      id: 'tutorial-white-warrior',
      type: 'WARRIOR',
      color: 'WHITE',
      square: 'e4',
      powerUsed: false,
    },
  ],
},
}

export default movementLesson
