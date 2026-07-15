const RANDOM_POOL = [
  'WARRIOR',
  'NINJA',
  'ELEPHANT',
  'CAMEL',
  'HORSE',
  'DRAGON',
  'GIRAFFE',
  'SNAKE',
  'LANCER',
  'SOLDIER',
]

export function getRandomPiece() {
  const index = Math.floor(Math.random() * RANDOM_POOL.length)
  return RANDOM_POOL[index]
}