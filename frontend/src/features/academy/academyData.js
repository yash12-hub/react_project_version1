import introductionLesson from './lessons/introductionLesson.js'
import boardLesson from './lessons/boardLesson.js'
import draftingLesson from './lessons/draftingLesson.js'
import movementLesson from './lessons/movementLesson.js'
import spawningLesson from './lessons/spawningLesson.js'
import homeClaimLesson from './lessons/homeClaimLesson.js'
import scoringLesson from './lessons/scoringLesson.js'
import pieceLesson from './lessons/pieceLesson.js'

export const ACADEMY_LESSONS = [
  introductionLesson,
  boardLesson,
  draftingLesson,
  movementLesson,
  spawningLesson,
  homeClaimLesson,
  scoringLesson,
  pieceLesson,
]

export const ACADEMY_LESSON_MAP = ACADEMY_LESSONS.reduce(
  (lessonMap, lesson) => {
    lessonMap[lesson.id] = lesson
    return lessonMap
  },
  {}
)

export const FIRST_LESSON_ID = ACADEMY_LESSONS[0].id

export function getLessonById(lessonId) {
  return ACADEMY_LESSON_MAP[lessonId] || null
}

export function getLessonIndex(lessonId) {
  return ACADEMY_LESSONS.findIndex(lesson => lesson.id === lessonId)
}

export function getPreviousLesson(lessonId) {
  const lessonIndex = getLessonIndex(lessonId)

  if (lessonIndex <= 0) return null

  return ACADEMY_LESSONS[lessonIndex - 1]
}

export function getNextLesson(lessonId) {
  const lessonIndex = getLessonIndex(lessonId)

  if (
    lessonIndex < 0 ||
    lessonIndex >= ACADEMY_LESSONS.length - 1
  ) {
    return null
  }

  return ACADEMY_LESSONS[lessonIndex + 1]
}

export const PIECE_GUIDES = [
  {
    type: 'WARRIOR',
    name: 'Warrior',
    tier: 'S',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves any number of playable squares horizontally, vertically, or diagonally. It combines the complete straight paths of the Elephant with the complete diagonal paths of the Camel.',

    capture:
      'Captures the first enemy piece encountered on any horizontal, vertical, or diagonal path. It cannot move beyond the captured piece.',

    ability:
      'Warrior has full queen-like board coverage, but it cannot jump over any piece.',

    strengths:
      'Excellent long-range board control. It can attack, defend, or reposition along all eight straight and diagonal directions.',

    limitations:
      'Every path is blocked by the first piece encountered. Friendly pieces block movement, and enemy pieces stop the path after capture.',
  },

  {
    type: 'SAGITTARIUS',
    name: 'Sagittarius',
    tier: 'S',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Moves 1 to 3 playable squares horizontally, vertically, or diagonally without jumping. It may also perform any normal Horse L-shaped leap: 2 squares in one direction and 1 perpendicular.',

    capture:
      'Captures the first enemy encountered on a sliding path within 3 squares, or captures an enemy on a valid Horse landing square.',

    ability:
      'Combines limited queen-like movement with the Horse’s ability to jump over intervening pieces.',

    strengths:
      'Highly versatile in both open and crowded positions. Sliding paths provide nearby control, while Horse leaps bypass blockers.',

    limitations:
      'Its sliding movement cannot exceed 3 squares and cannot jump. Only the Horse portion can bypass intervening pieces.',
  },

  {
    type: 'NINJA',
    name: 'Ninja',
    tier: 'S',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves exactly 1, 2, or 3 playable squares horizontally, vertically, or diagonally. It may jump over every intervening piece.',

    capture:
      'Captures an enemy on any valid landing square within its 3-square range, even when pieces occupy squares between the Ninja and its destination.',

    ability:
      'Intervening pieces do not block Ninja movement. Only the destination matters.',

    strengths:
      'Exceptional in crowded positions. It can infiltrate through formations that completely block ordinary sliding pieces.',

    limitations:
      'Its maximum range is 3 squares. It cannot control distant squares like the unlimited Warrior.',
  },

  {
    type: 'GAJASHVA',
    name: 'Gajashva',
    tier: 'S',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Combines the complete movement of the Elephant and Horse. It may move any number of playable squares horizontally or vertically, or perform an L-shaped Horse leap.',

    capture:
      'Captures the first enemy encountered on a horizontal or vertical Elephant path, or captures an enemy on a valid Horse landing square.',

    ability:
      'Its Horse movement jumps over intervening pieces. Its Elephant movement remains blocked by pieces along the path.',

    strengths:
      'Combines powerful straight-line control with leap access, allowing it to remain effective on both open and crowded boards.',

    limitations:
      'It has no diagonal Camel paths. Its straight Elephant paths can be blocked, although its Horse movement can escape congestion.',
  },

  {
    type: 'ELEPHANT',
    name: 'Elephant',
    tier: 'A',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves any number of playable squares horizontally or vertically. It cannot move diagonally or jump over pieces.',

    capture:
      'Captures the first enemy piece encountered on a horizontal or vertical path.',

    ability:
      'Provides unlimited straight-line movement across ranks and files.',

    strengths:
      'Strong control of rows and columns. It is highly effective on open files and ranks.',

    limitations:
      'It has no diagonal movement, and every straight path is blocked by the first piece encountered.',
  },

  {
    type: 'RHINO',
    name: 'Rhino',
    tier: 'A',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Moves any number of playable squares diagonally like a Camel. It may also move exactly 1 square horizontally or vertically.',

    capture:
      'Captures the first enemy encountered on a diagonal path, or captures an adjacent enemy 1 square horizontally or vertically.',

    ability:
      'Combines unlimited diagonal movement with adjacent straight movement.',

    strengths:
      'Controls long diagonal paths while retaining the ability to reposition or attack on adjacent straight squares.',

    limitations:
      'Its long-range paths are diagonal only. Horizontal and vertical movement is limited to 1 square, and it cannot jump.',
  },

  {
    type: 'CAMEL',
    name: 'Camel',
    tier: 'B',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves any number of playable squares diagonally. It cannot move horizontally, vertically, or jump over pieces.',

    capture:
      'Captures the first enemy piece encountered on a diagonal path.',

    ability:
      'Provides unlimited diagonal movement across the board.',

    strengths:
      'Strong diagonal pressure and useful long-range control when its paths are open.',

    limitations:
      'It remains bound to the same square color throughout the match and is blocked by the first piece on each path.',
  },

  {
    type: 'DRAGON',
    name: 'Dragon',
    tier: 'B',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Leaps in an extended L shape: 3 squares along one axis and 1 square along the other. Horizontal movement wraps across the left and right board edges.',

    capture:
      'Captures an enemy occupying any valid 3-by-1 landing square. Intervening pieces do not block the leap.',

    ability:
      'Can cross the horizontal edge of the board and reappear on the opposite side when calculating its landing file.',

    strengths:
      'Creates unusual attacks from long leaping distances and can threaten across the horizontal board boundary.',

    limitations:
      'Its destinations are limited to the 3-by-1 pattern. Vertical movement does not wrap beyond the top or bottom of the board.',
  },

  {
    type: 'HORSE',
    name: 'Horse',
    tier: 'B',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Leaps in an L shape: 2 squares along one axis and 1 square along the other.',

    capture:
      'Captures an enemy occupying a valid L-shaped landing square.',

    ability:
      'Jumps over all intervening pieces. Only the destination square affects whether the move is legal.',

    strengths:
      'Excellent in crowded positions and capable of reaching squares that sliding pieces cannot directly attack.',

    limitations:
      'Its movement is restricted to fixed L-shaped destinations and does not naturally control nearby straight or diagonal squares.',
  },

  {
    type: 'UNICORN',
    name: 'Unicorn',
    tier: 'B',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Leaps in an extended L shape: 3 squares along one axis and 1 square along the other.',

    capture:
      'Captures an enemy occupying a valid 3-by-1 landing square.',

    ability:
      'Jumps over all intervening pieces to reach its destination.',

    strengths:
      'Provides long leaping attacks and reaches unusual squares beyond the normal Horse pattern.',

    limitations:
      'It has only fixed 3-by-1 destinations and, unlike the Dragon, does not wrap across board edges.',
  },

  {
    type: 'DONKEY',
    name: 'Donkey',
    tier: 'B',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Uses the same 2-by-1 L-shaped destination pattern as the Horse, but it cannot freely jump over pieces.',

    capture:
      'Captures an enemy on a valid L-shaped destination only when at least one of the Donkey’s two possible orthogonal routes to that destination is clear.',

    ability:
      'For each L-shaped target, the Donkey checks two possible bent routes. The move remains legal if either route is unobstructed.',

    strengths:
      'Retains Horse-like destination coverage while rewarding careful path planning and board positioning.',

    limitations:
      'Unlike the Horse, surrounding pieces can block both possible routes and make an otherwise valid L-shaped destination unreachable.',
  },

  {
    type: 'GIRAFFE',
    name: 'Giraffe',
    tier: 'B',
    comboCount: 1,
    variants: ['Classic', 'Magical'],

    movement:
      'Leaps exactly 2 or 3 squares horizontally or vertically. It cannot move diagonally or move only 1 square.',

    capture:
      'Captures an enemy occupying a valid landing square exactly 2 or 3 squares away on the same rank or file.',

    ability:
      'Jumps over all intervening pieces while making its 2-square or 3-square straight leap.',

    strengths:
      'Provides direct straight-line pressure through crowded formations without being blocked by intervening pieces.',

    limitations:
      'It cannot move diagonally, cannot land 1 square away, and cannot travel beyond exactly 2 or 3 squares.',
  },

  {
    type: 'WOLF',
    name: 'Wolf',
    tier: 'C',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Moves exactly 1 playable square horizontally, vertically, or diagonally.',

    capture:
      'Captures an adjacent enemy exactly 1 square away in any direction.',

    ability:
      'Wolf invisibility is handled by the board presentation and its special interactions. Antelope cannot detect or swap with a Wolf.',

    strengths:
      'Its invisibility and immunity to Antelope radar create hidden tactical pressure despite its short movement range.',

    limitations:
      'Its movement and capture range are limited to 1 adjacent square. Its strength depends heavily on using invisibility effectively.',
  },

  {
    type: 'MONKEY',
    name: 'Monkey',
    tier: 'C',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Moves exactly 1 square horizontally, vertically, or diagonally. When movement crosses any board edge, the Monkey wraps to the opposite side.',

    capture:
      'Captures an enemy on any valid adjacent or wrapped destination square.',

    ability:
      'Wraps across both horizontal and vertical board boundaries. For example, moving left from file a reaches file i, and moving below rank 0 reaches rank 10.',

    strengths:
      'Can escape edges, attack across board boundaries, and treat opposite sides of the board as adjacent.',

    limitations:
      'It moves only 1 step per action. Friendly pieces still block its destination, including wrapped destinations.',
  },

  {
    type: 'ANTELOPE',
    name: 'Antelope',
    tier: 'C',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Normally moves exactly 1 square horizontally, vertically, or diagonally.',

    capture:
      'Captures adjacent enemies through normal movement. Non-adjacent enemies may become swap targets instead of capture targets.',

    ability:
      'Before its horns are used, the Antelope may swap positions with any non-adjacent enemy piece except a Wolf. The swap is unavailable on the team’s final move before its scheduled arrival spawn and cannot be used again after powerUsed becomes true.',

    strengths:
      'Can dramatically change the battlefield by exchanging positions with a distant enemy, bypassing ordinary distance and path restrictions.',

    limitations:
      'It cannot swap with friendly pieces, adjacent enemies, or Wolves. Its swap is unavailable after use and during the team’s 8th arrival move.',
  },

  {
    type: 'SKUNK',
    name: 'Skunk',
    tier: 'C',
    comboCount: 1,
    variants: ['Magical'],

    movement:
      'Moves exactly 1 playable square horizontally, vertically, or diagonally.',

    capture:
      'Captures an adjacent enemy exactly 1 square away in any direction.',

    ability:
      'Its intended stink aura restricts the 8 surrounding squares for all other pieces. The Skunk itself may still be captured directly on its occupied square.',

    strengths:
      'Controls nearby space and can immobilize short-range or directionally restricted enemy pieces.',

    limitations:
      'Its own movement range is only 1 square. The aura does not make the Skunk immune to direct capture.',

    implementationNote:
      'The movement engine currently implements the Skunk’s king-like movement. Confirm that the global aura restriction is also applied when legal targets are calculated for every other piece.',
  },

  {
    type: 'SNAKE',
    name: 'Snake',
    tier: 'D',
    comboCount: 4,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves exactly 1 square diagonally in any direction.',

    capture:
      'Captures an enemy exactly 1 diagonal square away.',

    ability:
      'One Snake draft result expands into 4 individual Snake units.',

    strengths:
      'Four units provide broad board presence and multiple diagonal threats.',

    limitations:
      'Each Snake moves only 1 diagonal square and remains bound to its original square color.',
  },

  {
    type: 'BULL',
    name: 'Bull',
    tier: 'D',
    comboCount: 2,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves exactly 1 square straight forward or exactly 1 square straight backward when the destination is empty.',

    capture:
      'Captures an enemy 1 square straight forward, diagonally forward-left, or diagonally forward-right.',

    ability:
      'One Bull draft result expands into 2 individual Bull units. Unlike Soldier, Bull may reposition backward without capturing.',

    strengths:
      'Combines forward pressure with backward repositioning and can capture both straight ahead and diagonally forward.',

    limitations:
      'Cannot capture backward, cannot move diagonally without capturing, and cannot jump over pieces.',
  },

  {
    type: 'SOLDIER',
    name: 'Soldier',
    tier: 'D',
    comboCount: 3,
    variants: ['Classic', 'Magical'],

    movement:
      'Moves exactly 1 square straight forward when that destination is empty. White moves toward increasing ranks, while Black moves toward decreasing ranks.',

    capture:
      'Captures an enemy exactly 1 square diagonally forward-left or diagonally forward-right. It cannot capture straight forward.',

    ability:
      'One Soldier draft result expands into 3 individual Soldier units. Reaching the enemy back rank currently triggers the game’s Soldier back-rank resolution.',

    strengths:
      'Three units provide formation pressure, multiple promotion or scoring opportunities, and useful support-row coverage.',

    limitations:
      'Cannot move backward, cannot capture straight forward, cannot move diagonally without capturing, and cannot jump.',

    implementationNote:
      'The current App logic awards Soldier back-rank points and returns the Soldier to its queue. Permanent promotion is planned but is not yet implemented.',
  },
]

export const RULE_SECTIONS = [
  {
    id: 'objective',
    title: 'Objective',
    content:
      'Build your army, control the board, claim homes, and reach the target score before your opponent.',
  },
  {
    id: 'draft',
    title: 'Draft',
    content:
      'Each draft roll selects a random available tier. White and Black then independently receive a random allowed piece from that same tier. Drafting continues until both sides have the required number of entries.',
  },
  {
    id: 'ready',
    title: 'Ready',
    content:
      'A player may become Ready only after completing the required draft. Queue ordering should be completed before Ready is selected.',
  },
  {
    id: 'support',
    title: 'Initial Support',
    content:
      'Support and combo pieces are expanded and placed on their side’s support row. Units that cannot be placed return to the bench.',
  },
  {
    id: 'spawn',
    title: 'Spawning',
    content:
      'The front piece of the queue enters through its valid spawn area. Normal pieces use launch pads, while support units follow their support spawning rules.',
  },
  {
    id: 'turns',
    title: 'Turns',
    content:
      'Players alternate actions. Pending support, spawning, timeout, or seizure actions must be resolved before ordinary movement continues.',
  },
  {
    id: 'homes',
    title: 'Homes',
    content:
      'Entering a home may create a claim. The defender receives the prescribed response before the claim succeeds or is defended.',
  },
  {
    id: 'all-out',
    title: 'All-Out and No Legal Move',
    content:
      'When a side meets the all-out condition or has no legal move, the opponent receives the configured points. If the target score is reached, the match ends immediately.',
  },
  {
    id: 'timer',
    title: 'Timer and Seizure',
    content:
      'Timed matches use an action clock and optional reserve. A timeout can trigger seizure, allowing the opposing controller to complete the timed-out side’s action under the game rules.',
  },
]
