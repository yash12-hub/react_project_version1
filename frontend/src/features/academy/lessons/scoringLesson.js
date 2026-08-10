const scoringLesson = {
  id: 'scoring',
  number: 7,
  title: 'Scoring and Winning',
  shortTitle: 'Scoring',
  duration: '3 min',
  category: 'SCORING',
  icon: '★',
  summary:
    'Understand scores, all-out situations, and the target-score victory.',
  sections: [
    {
      heading: 'Target score',
      text:
        'Each match has a target score. The first side to reach it wins immediately.',
    },
    {
      heading: 'Home scoring',
      text:
        'Successful home claims award points based on the type of home entered and the current scoring rules.',
    },
    {
      heading: 'All-out',
      text:
        'If a side has no active legal unit while the relevant all-out conditions are met, the opponent receives the configured all-out points.',
    },
    {
      heading: 'No legal move',
      text:
        'A player may still have pieces on the board but no legal movement. Restrictions such as the Skunk aura can create this situation.',
    },
  ],
  keyPoints: [
    'The target score determines victory.',
    'Home claims are a major scoring method.',
    'All-out and no-legal-move currently award 4 points.',
    'The winner is determined before later side effects continue.',
  ],
  exercise: {
    type: 'SCORE_CHOICE',
    instruction:
      'Your score is 8 and the target is 10. Choose the result that wins immediately.',
    successMessage:
      'Correct! Reaching or exceeding the target score ends the match.',
    choices: [
      {
        id: 'one-point',
        label: 'Gain 1 point',
        correct: false,
      },
      {
        id: 'two-points',
        label: 'Gain 2 points',
        correct: true,
      },
      {
        id: 'no-score',
        label: 'End the turn without scoring',
        correct: false,
      },
    ],
  },
}

export default scoringLesson