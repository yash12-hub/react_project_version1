import { useState } from 'react'
import { PIECE_CATALOG } from '../engine/pieceCatalog.js'

const TIER_POOLS = {
  S: ['WARRIOR', 'SAGITTARIUS', 'NINJA', 'LANCER'],
  A: ['ELEPHANT', 'RHINO', 'GIRAFFE'],
  B: ['CAMEL', 'DRAGON', 'HORSE', 'UNICORN', 'DONKEY'],
  C: ['WOLF', 'MONKEY', 'ANTELOPE'],
  D: ['SNAKE', 'BULL', 'SOLDIER'],
}

const REQUIRED_DRAFT_ROLLS = 8

function getPieceMaterial(type) {
  return PIECE_CATALOG[type]?.materialScore ?? 0
}

function getDraftMaterial(type) {
  return PIECE_CATALOG[type]?.comboTotal ?? getPieceMaterial(type)
}

function calculateMaterialTotal(army) {
  return army.reduce((total, type) => total + getDraftMaterial(type), 0)
}

function getQueueLabel(piece, index, isGameStartedView) {
  const catalog = PIECE_CATALOG[piece]

  if (!catalog) return piece

  if (!isGameStartedView && catalog.comboCount > 1) {
    return `${piece} x${catalog.comboCount}`
  }

  return piece
}

function useDraftSystem() {
  const [whiteArmy, setWhiteArmy] = useState([])
  const [blackArmy, setBlackArmy] = useState([])

  const [whiteReady, setWhiteReady] = useState(false)
  const [blackReady, setBlackReady] = useState(false)

  function rollPiece() {
  const draftComplete =
    whiteArmy.length >= REQUIRED_DRAFT_ROLLS &&
    blackArmy.length >= REQUIRED_DRAFT_ROLLS

  if (draftComplete) return

  const tierKeys = Object.keys(TIER_POOLS)
  const pickedTier =
    tierKeys[Math.floor(Math.random() * tierKeys.length)]

  const pool = TIER_POOLS[pickedTier]

  const whitePick =
    pool[Math.floor(Math.random() * pool.length)]

  const blackPick =
    pool[Math.floor(Math.random() * pool.length)]

  setWhiteArmy(prev => {
    if (prev.length >= REQUIRED_DRAFT_ROLLS) return prev
    return [...prev, whitePick]
  })

  setBlackArmy(prev => {
    if (prev.length >= REQUIRED_DRAFT_ROLLS) return prev
    return [...prev, blackPick]
  })
}

function canSetReady(color) {
  const army = color === 'WHITE' ? whiteArmy : blackArmy

  return army.length === REQUIRED_DRAFT_ROLLS
}


  function moveUp(color, index) {
    const army = color === 'WHITE' ? [...whiteArmy] : [...blackArmy]

    if (index === 0) return

    ;[army[index - 1], army[index]] = [army[index], army[index - 1]]

    if (color === 'WHITE') {
      setWhiteArmy(army)
    } else {
      setBlackArmy(army)
    }
  }

  function moveDown(color, index) {
    const army = color === 'WHITE' ? [...whiteArmy] : [...blackArmy]

    if (index === army.length - 1) return

    ;[army[index + 1], army[index]] = [army[index], army[index + 1]]

    if (color === 'WHITE') {
      setWhiteArmy(army)
    } else {
      setBlackArmy(army)
    }
  }

  function shiftQueue(color) {
    if (color === 'WHITE') {
      setWhiteArmy(prev => prev.slice(1))
    }

    if (color === 'BLACK') {
      setBlackArmy(prev => prev.slice(1))
    }
  }

  function sendToQueue(piece) {
    if (!piece) return

    if (piece.color === 'WHITE') {
      setWhiteArmy(prev => [...prev, piece.type])
    }

    if (piece.color === 'BLACK') {
      setBlackArmy(prev => [...prev, piece.type])
    }
  }

  function sendManyToQueue(color, pieceTypes) {
    if (!pieceTypes || pieceTypes.length === 0) return

    if (color === 'WHITE') {
      setWhiteArmy(prev => [...prev, ...pieceTypes])
    }

    if (color === 'BLACK') {
      setBlackArmy(prev => [...prev, ...pieceTypes])
    }
  }

  function resetDraft() {
    setWhiteArmy([])
    setBlackArmy([])
    setWhiteReady(false)
    setBlackReady(false)
  }

  function setWhiteReadyFlag(value) {
  if (value && whiteArmy.length < 8) return
  setWhiteReady(value)
}

function setBlackReadyFlag(value) {
  if (value && blackArmy.length < 8) return
  setBlackReady(value)
}

  return {
    whiteArmy,
    setWhiteArmy,
    blackArmy,
    setBlackArmy,

    whiteReady,
    setWhiteReady: setWhiteReadyFlag,
    blackReady,
    setBlackReady: setBlackReadyFlag,

    rollPiece,
    moveUp,
    moveDown,
    shiftQueue,
    sendToQueue,
    sendManyToQueue,
    resetDraft,

    calculateMaterialTotal,
    getQueueLabel,

    REQUIRED_DRAFT_ROLLS,
    canSetReady,
  }
}

export default useDraftSystem