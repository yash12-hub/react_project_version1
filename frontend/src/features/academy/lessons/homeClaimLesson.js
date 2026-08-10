const homeClaimLesson = {
  id: 'home-claims',
  number: 6,
  title: 'Homes and Claims',
  shortTitle: 'Home Claims',
  duration: '4 min',
  category: 'SCORING',
  icon: '⌂',
  summary:
    'Learn how pieces create, defend, and complete home claims.',
  sections: [
    {
      heading: 'Entering a home',
      text:
        'Moving onto a home can create a pending home claim. The value depends on whether the piece entered its own home or the enemy home.',
    },
    {
      heading: 'The defender responds',
      text:
        'The opposing player receives their next move to defend the claimed home according to the home-defense rules.',
    },
    {
      heading: 'Claim resolution',
      text:
        'If the defender successfully reaches the claimed home, the claim is defended. Otherwise, the claim succeeds at the end of the defender’s move.',
    },
    {
      heading: 'Winning stops immediately',
      text:
        'If a successful home claim reaches the target score, the match ends immediately before later removal, all-out, or other side effects.',
    },
  ],
  keyPoints: [
    'A home claim is not always scored immediately.',
    'The defender receives one response move.',
    'A defended claim does not award claim points.',
    'A successful claim may relocate the home.',
    'Target score ends the match immediately.',
  ],
  exercise: {
  type: 'MOVE_PIECE',
  instruction:
    'Select the White Horse on d3. Study its available moves, then move it onto the highlighted home at e5.',
  successMessage:
    'Home claim created! The Horse entered the home at e5. The defender now receives one move to defend the claim.',
  actingColor: 'WHITE',
  targetSquare: 'e5',
  homeSquares: ['e5'],
  pieces: [
    {
      id: 'tutorial-home-horse',
      type: 'HORSE',
      color: 'WHITE',
      square: 'd3',
      powerUsed: false,
    },
  ],
},
}

export default homeClaimLesson
