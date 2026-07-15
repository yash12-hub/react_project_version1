import { useState, useEffect } from 'react'
import Board from './components/board/Board.jsx'

import { getLegalTargets } from './engine/moveEngine.js'
import { applyMove, switchTurn } from './engine/gameEngine.js'
import { PIECE_CATALOG } from './engine/pieceCatalog.js'
import { createHomeClaim, resolveHomeClaim } from './engine/homeClaimEngine.js'
import { TARGET_SCORE, SCORE_VALUES } from './engine/scoreEngine.js'

import {
  RESERVE_OPTIONS,
  createTimerState,
  getReserveSeconds,
  resetTurnClock,
  tickChamberTimer,
  formatClock,
} from './engine/timerEngine.js'

import {
  createNormalAction,
  createTimeoutSeizureAction,
} from './engine/seizureEngine.js'

import {
  createGameStartLog,
  createInitialSupportLog,
  createSpawnLog,
  createMoveLog,
  createCaptureLog,
  createAntelopeSwapLog,
  createHomeClaimCreatedLog,
  createHomeClaimDefendedLog,
  createHomeClaimSuccessLog,
  createSoldierScoreLog,
  createAllOutLog,
  createTimeoutLog,
  createSeizureStartLog,
  createSeizureCompleteLog,
  createWinLog,
} from './engine/matchLogEngine.js'

import useDraftSystem from './hooks/useDraftSystem.js'
import useMatchLog from './hooks/useMatchLog.js'
import useScoreSystem from './hooks/useScoreSystem.js'
import useSpawnSystem from './hooks/useSpawnSystem.js'

import SidePanel from './components/panels/SidePanel.jsx'
import TimerSetupPanel from './components/panels/TimerSetupPanel.jsx'
import MatchLogButton from './components/panels/MatchLogButton.jsx'
import MatchLogModal from './components/panels/MatchLogModal.jsx'
import WinnerModal from './components/panels/WinnerModal.jsx'

function App() {
  // ╔══════════════════════╗
  // ✅ DRAFT / BENCH SYSTEM
  // ╚══════════════════════╝
  const {
    whiteArmy,
    setWhiteArmy,
    blackArmy,
    setBlackArmy,

    whiteReady,
    setWhiteReady,
    blackReady,
    setBlackReady,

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
    updateReady,
  } = useDraftSystem()

  // ╔══════════════════════╗
  // ✅ MATCH LOG SYSTEM
  // ╚══════════════════════╝
  const {
    matchLog,
    replaceMatchLog,

    setTurnNumber,
    nextTurnNumber,

    isMatchLogOpen,
    openMatchLog,
    closeMatchLog,

    addMatchLog: addMatchLogFromHook,
    copyMatchLogText,
    resetMatchLog,
  } = useMatchLog()

  // ╔══════════════════════╗
  // ✅ SCORE SYSTEM
  // ╚══════════════════════╝
  const {
    whiteScore,
    setWhiteScore,
    blackScore,
    setBlackScore,

    winner,
    setWinner,

    getScore: getScoreFromHook,
    getScoreSnapshot: getScoreSnapshotFromHook,
    awardScore: awardScoreFromHook,
    resetScoreSystem,
  } = useScoreSystem({
    targetScore: TARGET_SCORE,
  })

  // ╔══════════════════════╗
  // ✅ CORE GAME STATE
  // ╚══════════════════════╝
  const [pieces, setPieces] = useState([])
  const [selectedPieceId, setSelectedPieceId] = useState(null)
  const [legalTargets, setLegalTargets] = useState([])
  const [currentTurn, setCurrentTurn] = useState('WHITE')

  const [whiteMoves, setWhiteMoves] = useState(0)
  const [blackMoves, setBlackMoves] = useState(0)
  const MOVE_LIMIT = 8

  // SETUP | INITIAL_SUPPORT | PLAYING
  const [phase, setPhase] = useState('SETUP')
  const isGameStarted = phase !== 'SETUP'

  // ╔══════════════════════╗
  // ✅ TIMER / SEIZURE STATE
  // ╚══════════════════════╝
  const [timerEnabled, setTimerEnabled] = useState(false)
  const [reserveOption, setReserveOption] = useState(RESERVE_OPTIONS.NONE)
  const [customReserveMinutes, setCustomReserveMinutes] = useState(5)

  const [timerState, setTimerState] = useState(() => createTimerState(0))
  const [timeoutStatus, setTimeoutStatus] = useState(null)
  const [timerActionKey, setTimerActionKey] = useState(0)
  const [seizureAction, setSeizureAction] = useState(null)

  // ╔══════════════════════╗
  // ✅ INITIAL SUPPORT STATE
  // ╚══════════════════════╝
  const [pendingInitialSupportColor, setPendingInitialSupportColor] =
    useState(null)

  const [initialSupportQueues, setInitialSupportQueues] = useState({
    WHITE: [],
    BLACK: [],
  })

  // ╔══════════════════════╗
  // ✅ HOME STATE
  // ╚══════════════════════╝
  const [whiteHome, setWhiteHome] = useState(null)
  const [blackHome, setBlackHome] = useState(null)
  const [pendingHomeAttack, setPendingHomeAttack] = useState(null)

  // ╔══════════════════════╗
  // ✅ CONSTANTS
  // ╚══════════════════════╝
  const WHITE_LAUNCH_PADS = ['d0', 'e0', 'f0']
  const BLACK_LAUNCH_PADS = ['d10', 'e10', 'f10']

  const SUPPORT_TYPES = [
    'SOLDIER',
    'MONKEY',
    'WOLF',
    'ANTELOPE',
    'SNAKE',
    'BULL',
    'SKUNK',
  ]

  const SUPPORT_ROW_FILES = ['e', 'd', 'f', 'c', 'g', 'b', 'h', 'a', 'i']

  // ╔══════════════════════╗
  // ✅ BASIC HELPERS
  // ╚══════════════════════╝
  function getLaunchPads(color) {
    return color === 'WHITE' ? WHITE_LAUNCH_PADS : BLACK_LAUNCH_PADS
  }

  function getArmy(color) {
    return color === 'WHITE' ? whiteArmy : blackArmy
  }

  function getScore(color) {
    return getScoreFromHook(color)
  }

  function getMoves(color) {
    return color === 'WHITE' ? whiteMoves : blackMoves
  }

  function getOpponent(color) {
    return color === 'WHITE' ? 'BLACK' : 'WHITE'
  }

  function getPieceAt(square, currentPieces = pieces) {
    return currentPieces.find(piece => piece.square === square)
  }

  function isSupportType(type) {
    return SUPPORT_TYPES.includes(type)
  }

  function getSupportSpawnRank(color) {
    return color === 'WHITE' ? 1 : 9
  }

  function getSupportSpawnSquares(color) {
    const rank = getSupportSpawnRank(color)
    return SUPPORT_ROW_FILES.map(file => `${file}${rank}`)
  }

  function getFrontQueuePiece(color) {
    return getArmy(color)[0]
  }

  function getComboCount(type) {
    return PIECE_CATALOG[type]?.comboCount ?? 1
  }

  function createPieceData(type, color, square) {
    return {
      id: `${color.toLowerCase()}-${type.toLowerCase()}-${Date.now()}-${Math.random()}`,
      type,
      color,
      square,
      powerUsed: false,
    }
  }

  function clearSelection() {
    setSelectedPieceId(null)
    setLegalTargets([])
  }

  function getActivePieces(color) {
    return pieces.filter(piece =>
      piece.color === color &&
      piece.square !== null &&
      (!pendingHomeAttack || piece.id !== pendingHomeAttack.pieceId)
    )
  }

  function teamHasAnyLegalMove(color) {
    return getActivePieces(color).some(piece =>
      getLegalTargets(piece, pieces, {
        teamMoveCount: getMoves(color),
        moveLimit: MOVE_LIMIT,
      }).length > 0
    )
  }

  // ╔══════════════════════╗
  // ✅ MATCH LOG HELPERS
  // ╚══════════════════════╝
  function addMatchLog(buildEntry) {
    addMatchLogFromHook(buildEntry, {
      phase,
      whiteScore,
      blackScore,
    })
  }

  function getScoreSnapshot(white = whiteScore, black = blackScore) {
    return getScoreSnapshotFromHook(white, black)
  }

  function logWinIfNeeded(color, nextWhiteScore, nextBlackScore) {
    addMatchLog(meta =>
      createWinLog({
        ...meta,
        winner: color,
        whiteScore: nextWhiteScore,
        blackScore: nextBlackScore,
      })
    )
  }

  function addSpawnLog(details) {
    addMatchLog(meta =>
      createSpawnLog({
        ...meta,
        ...details,
      })
    )
  }

  // ╔══════════════════════╗
  // ✅ ACTION CLOCK
  // ╚══════════════════════╝
  function restartActionClock() {
    setTimerActionKey(prev => prev + 1)
  }

  // ╔══════════════════════╗
  // ✅ SPAWN SYSTEM
  // ╚══════════════════════╝
  const {
    pendingSpawnColor,
    setPendingSpawnColor,

    pendingSpawnQueue,
    setPendingSpawnQueue,

    initialSpawnOrder,
    setInitialSpawnOrder,

    requestSpawn,
    getSpawnTargets,
    spawnPendingPieceAt,

    resetSpawnSystem,
  } = useSpawnSystem({
    setPieces,
    winner,
    getArmy,
    getFrontQueuePiece,
    isSupportType,
    getSupportSpawnSquares,
    getLaunchPads,
    getPieceAt,
    createPieceData,
    shiftQueue,
    sendToQueue,
    restartActionClock,
    addSpawnLog,
  })

  // ╔══════════════════════╗
  // ✅ TIMER / SEIZURE HELPERS
  // ╚══════════════════════╝
  function getCurrentReserveSeconds() {
    return getReserveSeconds(reserveOption, customReserveMinutes)
  }

  function hasReserveEnabled() {
    return getCurrentReserveSeconds() > 0
  }

  function getActingColor() {
    if (seizureAction) {
      return seizureAction.actingColor
    }

    if (phase === 'INITIAL_SUPPORT') {
      return pendingInitialSupportColor
    }

    if (phase === 'PLAYING') {
      if (pendingSpawnColor && getSpawnTargets().length > 0) {
        return pendingSpawnColor
      }

      return currentTurn
    }

    return null
  }

  function getControllerColor() {
    if (!timerEnabled) return null
    if (winner) return null

    if (seizureAction) {
      return seizureAction.controller
    }

    if (phase === 'INITIAL_SUPPORT') {
      return pendingInitialSupportColor
    }

    if (phase === 'PLAYING') {
      if (pendingSpawnColor && getSpawnTargets().length > 0) {
        return pendingSpawnColor
      }

      return currentTurn
    }

    return null
  }

  const activeTimerColor = getControllerColor()
  const actingColor = getActingColor()

  function completeCurrentAction() {
    if (seizureAction) {
      addMatchLog(meta =>
        createSeizureCompleteLog({
          ...meta,
          controller: seizureAction.controller,
          actingColor: seizureAction.actingColor,
        })
      )

      const controller = seizureAction.controller

      setSeizureAction(null)
      setCurrentTurn(controller)
      nextTurnNumber()
      restartActionClock()
      return
    }

    setCurrentTurn(prev => switchTurn(prev))
    nextTurnNumber()
    restartActionClock()
  }

  function triggerTimeoutSeizure() {
    const currentAction = seizureAction || createNormalAction(actingColor)

    if (!currentAction) return

    const nextAction = createTimeoutSeizureAction(currentAction)

    if (!nextAction) return

    addMatchLog(meta =>
      createTimeoutLog({
        ...meta,
        timedOutColor: activeTimerColor,
      })
    )

    addMatchLog(meta =>
      createSeizureStartLog({
        ...meta,
        controller: nextAction.controller,
        actingColor: nextAction.actingColor,
      })
    )

    setSelectedPieceId(null)
    setLegalTargets([])
    setSeizureAction(nextAction)

    setTimeoutStatus({
      color: nextAction.controller,
      message: `${nextAction.controller} controls ${nextAction.actingColor}'s move`,
    })

    restartActionClock()
  }

  // ╔══════════════════════╗
  // ✅ SCORE HELPERS
  // ╚══════════════════════╝
  function awardScore(color, amount) {
    return awardScoreFromHook(color, amount, {
      onWin: ({
        winner: winningColor,
        whiteScore: nextWhiteScore,
        blackScore: nextBlackScore,
      }) => {
        clearSelection()
        setPendingSpawnColor(null)
        setPendingSpawnQueue([])
        setPendingInitialSupportColor(null)

        logWinIfNeeded(winningColor, nextWhiteScore, nextBlackScore)
      },
    })
  }

  // ╔══════════════════════╗
  // ✅ HOME
  // ╚══════════════════════╝
  function assignHomes() {
    const center = ['d5', 'e5', 'f5']
    const shuffled = [...center].sort(() => Math.random() - 0.5)

    setWhiteHome(shuffled[0])
    setBlackHome(shuffled[1])
  }

  function buildHomeClaimFromOccupant(homeOwner, occupyingPiece, homeSquare) {
    if (!occupyingPiece) return null

    const isOwnHomeClaim = occupyingPiece.color === homeOwner

    return {
      attacker: occupyingPiece.color,
      homeOwner,
      square: homeSquare,
      pieceId: occupyingPiece.id,
      reward: isOwnHomeClaim
        ? SCORE_VALUES.OWN_HOME
        : SCORE_VALUES.ENEMY_HOME,
      stealPenalty: isOwnHomeClaim
        ? 0
        : SCORE_VALUES.ENEMY_HOME_PENALTY,
    }
  }

  function relocateHome(homeColor, currentPieces = pieces) {
    const center = ['d5', 'e5', 'f5']
    let newHomeSquare = null

    if (homeColor === 'WHITE') {
      const available = center.filter(square =>
        square !== whiteHome && square !== blackHome
      )

      if (available.length > 0) {
        newHomeSquare = available[Math.floor(Math.random() * available.length)]
        setWhiteHome(newHomeSquare)
      }
    }

    if (homeColor === 'BLACK') {
      const available = center.filter(square =>
        square !== blackHome && square !== whiteHome
      )

      if (available.length > 0) {
        newHomeSquare = available[Math.floor(Math.random() * available.length)]
        setBlackHome(newHomeSquare)
      }
    }

    if (!newHomeSquare) return null

    const occupyingPiece = currentPieces.find(piece =>
      piece.square === newHomeSquare
    )

    return buildHomeClaimFromOccupant(homeColor, occupyingPiece, newHomeSquare)
  }

  // ╔══════════════════════╗
  // ✅ INITIAL SUPPORT
  // ╚══════════════════════╝
  function getInitialSupportCount(type) {
    if (!isSupportType(type)) return 0
    return getComboCount(type)
  }

  function expandInitialSupportQueue(army) {
    const supportUnits = []
    const normalQueue = []

    for (const type of army) {
      if (isSupportType(type)) {
        const count = getInitialSupportCount(type)

        for (let i = 0; i < count; i++) {
          supportUnits.push(type)
        }
      } else {
        normalQueue.push(type)
      }
    }

    return {
      supportUnits,
      normalQueue,
    }
  }

  function getInitialSupportTargets() {
    if (!pendingInitialSupportColor) return []

    return getSupportSpawnSquares(pendingInitialSupportColor)
      .filter(square => !pieces.some(piece => piece.square === square))
      .map(square => ({
        square,
        kind: 'move',
      }))
  }

  function placeInitialSupportAt(square) {
    if (!pendingInitialSupportColor) return

    const validSquares = getSupportSpawnSquares(pendingInitialSupportColor)

    if (!validSquares.includes(square)) return
    if (pieces.some(piece => piece.square === square)) return

    const queue = initialSupportQueues[pendingInitialSupportColor]

    if (!queue || queue.length === 0) {
      finishInitialSupportStep()
      return
    }

    const type = queue[0]
    const newPiece = createPieceData(type, pendingInitialSupportColor, square)

    addMatchLog(meta =>
      createInitialSupportLog({
        ...meta,
        color: pendingInitialSupportColor,
        piece: type,
        square,
      })
    )

    setPieces(prev => [...prev, newPiece])

    const remainingQueue = queue.slice(1)

    if (pendingInitialSupportColor === 'WHITE') {
      setInitialSupportQueues(prev => ({
        ...prev,
        WHITE: remainingQueue,
      }))
    }

    if (pendingInitialSupportColor === 'BLACK') {
      setInitialSupportQueues(prev => ({
        ...prev,
        BLACK: remainingQueue,
      }))
    }

    if (remainingQueue.length === 0) {
      finishInitialSupportStep()
    }
  }

  function finishInitialSupportStep() {
    if (pendingInitialSupportColor === 'WHITE') {
      if (initialSupportQueues.BLACK.length > 0) {
        setPendingInitialSupportColor('BLACK')
        restartActionClock()
        return
      }

      setPendingInitialSupportColor(null)
      startInitialNormalSpawn()
      return
    }

    if (pendingInitialSupportColor === 'BLACK') {
      setPendingInitialSupportColor(null)
      startInitialNormalSpawn()
    }
  }

  // ╔══════════════════════╗
  // ✅ START / COMPENSATION
  // ╚══════════════════════╝
  function calculateCompensation(whiteTotal, blackTotal) {
    if (whiteTotal === blackTotal) {
      return {
        weaker: null,
        compensationMoves: 0,
        bonusSpawns: 0,
        remainder: 0,
      }
    }

    const weaker = whiteTotal < blackTotal ? 'WHITE' : 'BLACK'
    const gap = Math.abs(whiteTotal - blackTotal)
    const compensationMoves = Math.floor(gap * 2)

    return {
      weaker,
      compensationMoves,
      bonusSpawns: Math.floor(compensationMoves / MOVE_LIMIT),
      remainder: compensationMoves % MOVE_LIMIT,
    }
  }

  function startGame() {
    assignHomes()

    const reserveSeconds = getCurrentReserveSeconds()

    setTimerState(createTimerState(reserveSeconds))
    setTimeoutStatus(null)
    setTimerActionKey(0)
    setSeizureAction(null)

    replaceMatchLog([
      createGameStartLog({
        number: 1,
        turn: 1,
        phase: 'SETUP',
        whiteArmy,
        blackArmy,
      }),
    ])

    setTurnNumber(1)

    const originalWhiteMaterial = calculateMaterialTotal(whiteArmy)
    const originalBlackMaterial = calculateMaterialTotal(blackArmy)

    const compensation = calculateCompensation(
      originalWhiteMaterial,
      originalBlackMaterial
    )

    if (compensation.weaker === 'WHITE') {
      setWhiteMoves(compensation.remainder)
    }

    if (compensation.weaker === 'BLACK') {
      setBlackMoves(compensation.remainder)
    }

    const compensationQueue = compensation.weaker
      ? Array.from({ length: compensation.bonusSpawns }, () => compensation.weaker)
      : []

    const whiteStart = expandInitialSupportQueue(whiteArmy)
    const blackStart = expandInitialSupportQueue(blackArmy)

    setPieces([])
    setWhiteArmy(whiteStart.normalQueue)
    setBlackArmy(blackStart.normalQueue)

    setPendingSpawnQueue(compensationQueue)

    setInitialSupportQueues({
      WHITE: whiteStart.supportUnits,
      BLACK: blackStart.supportUnits,
    })

    setCurrentTurn('WHITE')

    if (whiteStart.supportUnits.length > 0) {
      setPhase('INITIAL_SUPPORT')
      setPendingInitialSupportColor('WHITE')
      return
    }

    if (blackStart.supportUnits.length > 0) {
      setPhase('INITIAL_SUPPORT')
      setPendingInitialSupportColor('BLACK')
      return
    }

    startInitialNormalSpawn(
      whiteStart.normalQueue,
      blackStart.normalQueue,
      compensationQueue
    )
  }

  function startInitialNormalSpawn(
    whiteQueue = whiteArmy,
    blackQueue = blackArmy,
    extraSpawnQueue = pendingSpawnQueue
  ) {
    const order = []

    if (whiteQueue.length > 0) order.push('WHITE')
    if (blackQueue.length > 0) order.push('BLACK')

    const fullOrder = [...order, ...extraSpawnQueue]

    setPhase('PLAYING')
    setInitialSpawnOrder([])
    setPendingSpawnQueue([])

    if (fullOrder.length > 0) {
      const [first, ...rest] = fullOrder
      setPendingSpawnColor(first)
      setPendingSpawnQueue(rest)
    } else {
      setPendingSpawnColor(null)
    }

    setCurrentTurn('WHITE')
    restartActionClock()
  }

  // ╔══════════════════════╗
  // ✅ EFFECTS
  // ╚══════════════════════╝
  useEffect(() => {
    if (
      whiteReady &&
      blackReady &&
      phase === 'SETUP' &&
      whiteArmy.length > 0 &&
      blackArmy.length > 0
    ) {
      startGame()
    }
  }, [whiteReady, blackReady])

  useEffect(() => {
    if (!timerEnabled) return
    if (!activeTimerColor) return
    if (winner) return
    if (phase === 'SETUP') return

    setTimerState(prev =>
      resetTurnClock(prev, activeTimerColor)
    )

    if (!seizureAction) {
      setTimeoutStatus(null)
    }
  }, [
    timerEnabled,
    activeTimerColor,
    timerActionKey,
    phase,
    winner,
    seizureAction,
  ])

  useEffect(() => {
    if (!timerEnabled) return
    if (!activeTimerColor) return
    if (winner) return
    if (phase === 'SETUP') return

    const intervalId = setInterval(() => {
      setTimerState(prev => {
        const result = tickChamberTimer(
          prev,
          activeTimerColor,
          {
            enabled: timerEnabled,
            hasReserve: hasReserveEnabled(),
          }
        )

        if (result.timeout) {
          triggerTimeoutSeizure()
        }

        return result.state
      })
    }, 1000)

    return () => clearInterval(intervalId)
  }, [
    timerEnabled,
    activeTimerColor,
    winner,
    phase,
    reserveOption,
    customReserveMinutes,
    seizureAction,
    actingColor,
    timerActionKey,
  ])

  useEffect(() => {
    if (winner) return

    if (whiteScore >= TARGET_SCORE) {
      setWinner('WHITE')
    }

    if (blackScore >= TARGET_SCORE) {
      setWinner('BLACK')
    }
  }, [whiteScore, blackScore, winner])

  useEffect(() => {
    if (phase !== 'INITIAL_SUPPORT') return
    if (!pendingInitialSupportColor) return

    const queue = initialSupportQueues[pendingInitialSupportColor]

    if (!queue || queue.length === 0) return

    const availableSquares = getInitialSupportTargets()

    if (availableSquares.length > 0) return

    sendManyToQueue(pendingInitialSupportColor, queue)

    if (pendingInitialSupportColor === 'WHITE') {
      setInitialSupportQueues(prev => ({
        ...prev,
        WHITE: [],
      }))
    }

    if (pendingInitialSupportColor === 'BLACK') {
      setInitialSupportQueues(prev => ({
        ...prev,
        BLACK: [],
      }))
    }

    finishInitialSupportStep()
  }, [phase, pendingInitialSupportColor, initialSupportQueues, pieces])

  useEffect(() => {
    if (winner) return
    if (phase !== 'PLAYING') return
    if (pendingInitialSupportColor) return
    if (seizureAction) return

    if (pendingSpawnColor && getSpawnTargets().length > 0) return

    const activePieces = getActivePieces(currentTurn)
    const opponent = getOpponent(currentTurn)
    const currentArmy = getArmy(currentTurn)

    if (activePieces.length === 0) {
      if (currentArmy.length > 0) {
        const nextWhiteScore =
          opponent === 'WHITE'
            ? whiteScore + SCORE_VALUES.ALL_OUT
            : whiteScore

        const nextBlackScore =
          opponent === 'BLACK'
            ? blackScore + SCORE_VALUES.ALL_OUT
            : blackScore

        addMatchLog(meta =>
          createAllOutLog({
            ...meta,
            scoringColor: opponent,
            targetColor: currentTurn,
            points: SCORE_VALUES.ALL_OUT,
            scoreAfter: getScoreSnapshot(nextWhiteScore, nextBlackScore),
          })
        )

        const didWin = awardScore(opponent, SCORE_VALUES.ALL_OUT)

        if (didWin) return

        requestSpawn(currentTurn, { force: true })

        if (currentTurn === 'WHITE') {
          setWhiteMoves(0)
        } else {
          setBlackMoves(0)
        }
      } else {
        setCurrentTurn(opponent)
        restartActionClock()
      }

      clearSelection()
      return
    }

    const hasLegalMove = teamHasAnyLegalMove(currentTurn)

    if (hasLegalMove) return

    const nextWhiteScore =
      opponent === 'WHITE'
        ? whiteScore + SCORE_VALUES.ALL_OUT
        : whiteScore

    const nextBlackScore =
      opponent === 'BLACK'
        ? blackScore + SCORE_VALUES.ALL_OUT
        : blackScore

    addMatchLog(meta =>
      createAllOutLog({
        ...meta,
        scoringColor: opponent,
        targetColor: currentTurn,
        points: SCORE_VALUES.ALL_OUT,
        scoreAfter: getScoreSnapshot(nextWhiteScore, nextBlackScore),
      })
    )

    const didWin = awardScore(opponent, SCORE_VALUES.ALL_OUT)

    if (didWin) return

    if (currentArmy.length > 0) {
      requestSpawn(currentTurn, { force: true })

      if (currentTurn === 'WHITE') {
        setWhiteMoves(0)
      } else {
        setBlackMoves(0)
      }
    } else {
      setCurrentTurn(opponent)
      restartActionClock()
    }

    clearSelection()
  }, [
    currentTurn,
    pieces,
    phase,
    pendingSpawnColor,
    pendingInitialSupportColor,
    winner,
    whiteArmy,
    blackArmy,
    pendingHomeAttack,
    seizureAction,
  ])

  // ╔══════════════════════╗
  // ✅ RESET
  // ╚══════════════════════╝
  function resetGame() {
    setTimerEnabled(false)
    setReserveOption(RESERVE_OPTIONS.NONE)
    setCustomReserveMinutes(5)
    setTimerState(createTimerState(0))
    setTimeoutStatus(null)
    setTimerActionKey(0)
    setSeizureAction(null)

    resetMatchLog()
    resetScoreSystem()
    resetSpawnSystem()
    resetDraft()

    setPieces([])
    setSelectedPieceId(null)
    setLegalTargets([])
    setCurrentTurn('WHITE')

    setWhiteMoves(0)
    setBlackMoves(0)

    setPhase('SETUP')

    setPendingInitialSupportColor(null)
    setInitialSupportQueues({
      WHITE: [],
      BLACK: [],
    })

    setWhiteHome(null)
    setBlackHome(null)
    setPendingHomeAttack(null)
  }

  // ╔══════════════════════╗
  // ✅ ALL-OUT / MOVE COUNTERS
  // ╚══════════════════════╝
  function handleAllOut(updatedPieces, capturedPiece = null) {
    const whiteAlive = updatedPieces.some(piece =>
      piece.color === 'WHITE' && piece.square !== null
    )

    const blackAlive = updatedPieces.some(piece =>
      piece.color === 'BLACK' && piece.square !== null
    )

    const whiteQueueCount =
      whiteArmy.length + (capturedPiece?.color === 'WHITE' ? 1 : 0)

    const blackQueueCount =
      blackArmy.length + (capturedPiece?.color === 'BLACK' ? 1 : 0)

    let newPieces = [...updatedPieces]

    if (!whiteAlive && whiteQueueCount > 0) {
      const nextBlackScore = blackScore + SCORE_VALUES.ALL_OUT

      addMatchLog(meta =>
        createAllOutLog({
          ...meta,
          scoringColor: 'BLACK',
          targetColor: 'WHITE',
          points: SCORE_VALUES.ALL_OUT,
          scoreAfter: getScoreSnapshot(whiteScore, nextBlackScore),
        })
      )

      const didWin = awardScore('BLACK', SCORE_VALUES.ALL_OUT)

      if (didWin) {
        return {
          piecesAfterAllOut: newPieces,
          winnerFound: true,
        }
      }

      requestSpawn('WHITE', { force: true })
      setWhiteMoves(0)
    }

    if (!blackAlive && blackQueueCount > 0) {
      const nextWhiteScore = whiteScore + SCORE_VALUES.ALL_OUT

      addMatchLog(meta =>
        createAllOutLog({
          ...meta,
          scoringColor: 'WHITE',
          targetColor: 'BLACK',
          points: SCORE_VALUES.ALL_OUT,
          scoreAfter: getScoreSnapshot(nextWhiteScore, blackScore),
        })
      )

      const didWin = awardScore('WHITE', SCORE_VALUES.ALL_OUT)

      if (didWin) {
        return {
          piecesAfterAllOut: newPieces,
          winnerFound: true,
        }
      }

      requestSpawn('BLACK', { force: true })
      setBlackMoves(0)
    }

    return {
      piecesAfterAllOut: newPieces,
      winnerFound: false,
    }
  }

  function applyMoveCounter(color) {
    if (color === 'WHITE') {
      const next = whiteMoves + 1

      if (next >= MOVE_LIMIT) {
        requestSpawn('WHITE')
        setWhiteMoves(0)
      } else {
        setWhiteMoves(next)
      }
    }

    if (color === 'BLACK') {
      const next = blackMoves + 1

      if (next >= MOVE_LIMIT) {
        requestSpawn('BLACK')
        setBlackMoves(0)
      } else {
        setBlackMoves(next)
      }
    }
  }

  // ╔══════════════════════╗
  // ✅ SOLDIER BACK-RANK
  // ╚══════════════════════╝
  function isSoldierBackRank(piece, square) {
    if (piece.type !== 'SOLDIER') return false

    const rank = Number(square.slice(1))

    if (piece.color === 'WHITE') {
      return rank === 9
    }

    if (piece.color === 'BLACK') {
      return rank === 1
    }

    return false
  }

  function resolveSoldierBackRankIfNeeded(selectedPiece, square, currentPieces) {
    if (!isSoldierBackRank(selectedPiece, square)) {
      return {
        piecesAfterSoldier: currentPieces,
        soldierScored: false,
        winnerFound: false,
      }
    }

    const nextWhiteScore =
      selectedPiece.color === 'WHITE'
        ? whiteScore + SCORE_VALUES.SOLDIER_BACK_RANK
        : whiteScore

    const nextBlackScore =
      selectedPiece.color === 'BLACK'
        ? blackScore + SCORE_VALUES.SOLDIER_BACK_RANK
        : blackScore

    addMatchLog(meta =>
      createSoldierScoreLog({
        ...meta,
        color: selectedPiece.color,
        square,
        points: SCORE_VALUES.SOLDIER_BACK_RANK,
        scoreAfter: getScoreSnapshot(nextWhiteScore, nextBlackScore),
      })
    )

    const didWin = awardScore(
      selectedPiece.color,
      SCORE_VALUES.SOLDIER_BACK_RANK
    )

    if (didWin) {
      return {
        piecesAfterSoldier: currentPieces,
        soldierScored: true,
        winnerFound: true,
      }
    }

    sendToQueue({
      ...selectedPiece,
      square,
    })

    const newPieces = currentPieces.filter(piece =>
      piece.id !== selectedPiece.id
    )

    return {
      piecesAfterSoldier: newPieces,
      soldierScored: true,
      winnerFound: false,
    }
  }

  // ╔══════════════════════╗
  // ✅ HOME CLAIM RESOLUTION
  // ╚══════════════════════╝
  function resolvePendingHomeClaimAfterMove(movedPiece, currentPieces) {
    if (!pendingHomeAttack) {
      return {
        piecesAfterClaim: currentPieces,
        winnerFound: false,
      }
    }

    const attacker = pendingHomeAttack.attacker
    const defender = attacker === 'WHITE' ? 'BLACK' : 'WHITE'
    const defenderMoved = movedPiece.color === defender

    if (!defenderMoved) {
      return {
        piecesAfterClaim: currentPieces,
        winnerFound: false,
      }
    }

    const defended = movedPiece.square === pendingHomeAttack.square

    const lockedPiece =
      pieces.find(piece => piece.id === pendingHomeAttack.pieceId) ||
      currentPieces.find(piece => piece.id === pendingHomeAttack.pieceId)

    if (defended) {
      addMatchLog(meta =>
        createHomeClaimDefendedLog({
          ...meta,
          claim: pendingHomeAttack,
          defenderPiece: movedPiece,
        })
      )

      sendToQueue(lockedPiece)

      const newPieces = currentPieces.filter(piece =>
        piece.id !== pendingHomeAttack.pieceId
      )

      setPendingHomeAttack(null)

      return {
        piecesAfterClaim: newPieces,
        winnerFound: false,
      }
    }

    let gameState = {
      whiteScore,
      blackScore,
      TARGET_SCORE,
      pendingHomeAttack,
      winner,
    }

    gameState = resolveHomeClaim({
      state: gameState,
      pendingHomeAttack,
      movedPiece,
    })

    addMatchLog(meta =>
      createHomeClaimSuccessLog({
        ...meta,
        claim: pendingHomeAttack,
        whiteScore: gameState.whiteScore,
        blackScore: gameState.blackScore,
      })
    )

    setWhiteScore(gameState.whiteScore)
    setBlackScore(gameState.blackScore)
    setPendingHomeAttack(gameState.pendingHomeAttack)

    if (gameState.winner) {
      setWinner(gameState.winner)

      addMatchLog(meta =>
        createWinLog({
          ...meta,
          winner: gameState.winner,
          whiteScore: gameState.whiteScore,
          blackScore: gameState.blackScore,
        })
      )

      return {
        piecesAfterClaim: currentPieces,
        winnerFound: true,
      }
    }

    sendToQueue(lockedPiece)

    let newPieces = currentPieces.filter(piece =>
      piece.id !== pendingHomeAttack.pieceId
    )

    const nextHomeClaim = relocateHome(pendingHomeAttack.homeOwner, newPieces)

    setPendingHomeAttack(nextHomeClaim)

    return {
      piecesAfterClaim: newPieces,
      winnerFound: false,
    }
  }

  function createNewHomeClaimIfNeeded(movedPiece, square) {
    const claim = createHomeClaim(
      movedPiece,
      square,
      whiteHome,
      blackHome
    )

    if (claim) {
      setPendingHomeAttack(claim)

      addMatchLog(meta =>
        createHomeClaimCreatedLog({
          ...meta,
          claim,
          piece: movedPiece,
        })
      )
    }
  }

  // ╔══════════════════════╗
  // ✅ ANTELOPE SWAP
  // ╚══════════════════════╝
  function applyAntelopeSwap(currentPieces, antelopePiece, targetSquare) {
    const enemyPiece = currentPieces.find(piece =>
      piece.square === targetSquare &&
      piece.color !== antelopePiece.color &&
      piece.type !== 'WOLF'
    )

    if (!enemyPiece) {
      return currentPieces
    }

    const antelopeOriginalSquare = antelopePiece.square

    return currentPieces.map(piece => {
      if (piece.id === antelopePiece.id) {
        return {
          ...piece,
          square: targetSquare,
          powerUsed: true,
        }
      }

      if (piece.id === enemyPiece.id) {
        return {
          ...piece,
          square: antelopeOriginalSquare,
        }
      }

      return piece
    })
  }

  // ╔══════════════════════╗
  // ✅ MAIN CLICK LOGIC
  // ╚══════════════════════╝
  function handleSquareClick(square) {
    if (winner) return

    if (pendingInitialSupportColor) {
      placeInitialSupportAt(square)
      return
    }

    if (pendingSpawnColor && getSpawnTargets().length > 0) {
      spawnPendingPieceAt(square)
      return
    }

    if (phase !== 'PLAYING') return

    const clickedPiece = pieces.find(piece => piece.square === square)
    const selectedPiece = pieces.find(piece => piece.id === selectedPieceId)
    const selectedTarget = legalTargets.find(target => target.square === square)

    if (selectedPiece && selectedTarget) {
      if (
        selectedPiece.type === 'ANTELOPE' &&
        selectedTarget.kind === 'swap' &&
        !selectedPiece.powerUsed
      ) {
        const enemyPieceForSwap = pieces.find(piece =>
          piece.square === square &&
          piece.color !== selectedPiece.color
        )

        const antelopeOriginalSquare = selectedPiece.square

        let newPieces = applyAntelopeSwap(
          pieces,
          selectedPiece,
          square
        )

        addMatchLog(meta =>
          createAntelopeSwapLog({
            ...meta,
            controller: seizureAction?.controller || selectedPiece.color,
            actingColor: selectedPiece.color,
            antelopeFrom: antelopeOriginalSquare,
            antelopeTo: square,
            enemyPiece: enemyPieceForSwap,
          })
        )

        const movedPiece =
          newPieces.find(piece => piece.id === selectedPiece.id) ||
          {
            ...selectedPiece,
            square,
            powerUsed: true,
          }

        const claimResult = resolvePendingHomeClaimAfterMove(
          movedPiece,
          newPieces
        )

        newPieces = claimResult.piecesAfterClaim

        if (claimResult.winnerFound) {
          setPieces(newPieces)
          clearSelection()
          return
        }

        createNewHomeClaimIfNeeded(movedPiece, movedPiece.square)

        applyMoveCounter(selectedPiece.color)

        setPieces(newPieces)
        clearSelection()
        completeCurrentAction()
        return
      }

      const originalSquare = selectedPiece.square

      const capturedPiece = pieces.find(piece =>
        piece.square === square &&
        piece.color !== selectedPiece.color
      )

      let newPieces = applyMove(pieces, selectedPiece, square)

      if (capturedPiece) {
        addMatchLog(meta =>
          createCaptureLog({
            ...meta,
            actor: selectedPiece.color,
            controller: seizureAction?.controller || selectedPiece.color,
            actingColor: selectedPiece.color,
            piece: selectedPiece.type,
            from: originalSquare,
            to: square,
            capturedPiece,
          })
        )

        sendToQueue(capturedPiece)
      } else {
        addMatchLog(meta =>
          createMoveLog({
            ...meta,
            actor: selectedPiece.color,
            controller: seizureAction?.controller || selectedPiece.color,
            actingColor: selectedPiece.color,
            piece: selectedPiece.type,
            from: originalSquare,
            to: square,
          })
        )
      }

      const moved = originalSquare !== square

      const movedPiece =
        newPieces.find(piece => piece.id === selectedPiece.id) ||
        {
          ...selectedPiece,
          square,
        }

      const claimResult = resolvePendingHomeClaimAfterMove(
        movedPiece,
        newPieces
      )

      newPieces = claimResult.piecesAfterClaim

      if (claimResult.winnerFound) {
        setPieces(newPieces)
        clearSelection()
        return
      }

      const soldierResult = resolveSoldierBackRankIfNeeded(
        movedPiece,
        square,
        newPieces
      )

      newPieces = soldierResult.piecesAfterSoldier

      if (soldierResult.winnerFound) {
        setPieces(newPieces)
        clearSelection()
        return
      }

      if (moved && !soldierResult.soldierScored) {
        const stillExistingMovedPiece =
          newPieces.find(piece => piece.id === selectedPiece.id) ||
          movedPiece

        createNewHomeClaimIfNeeded(stillExistingMovedPiece, square)
      }

      const allOutResult = handleAllOut(newPieces, capturedPiece)

      newPieces = allOutResult.piecesAfterAllOut

      if (allOutResult.winnerFound) {
        setPieces(newPieces)
        clearSelection()
        return
      }

      const whiteAliveAfter = newPieces.some(piece =>
        piece.color === 'WHITE' && piece.square !== null
      )

      const blackAliveAfter = newPieces.some(piece =>
        piece.color === 'BLACK' && piece.square !== null
      )

      const causedAllOut = !whiteAliveAfter || !blackAliveAfter

      if (!causedAllOut && !soldierResult.soldierScored) {
        applyMoveCounter(selectedPiece.color)
      }

      setPieces(newPieces)
      clearSelection()
      completeCurrentAction()
      return
    }

    if (clickedPiece) {
      if (clickedPiece.color !== actingColor) return

      if (pendingHomeAttack && clickedPiece.id === pendingHomeAttack.pieceId) {
        return
      }

      setSelectedPieceId(clickedPiece.id)

      setLegalTargets(
        getLegalTargets(clickedPiece, pieces, {
          teamMoveCount: getMoves(clickedPiece.color),
          moveLimit: MOVE_LIMIT,
        })
      )

      return
    }

    clearSelection()
  }

  const spawnTargets =
    pendingSpawnColor && getSpawnTargets().length > 0
      ? getSpawnTargets()
      : []

  const boardLegalTargets = pendingInitialSupportColor
    ? getInitialSupportTargets()
    : spawnTargets.length > 0
      ? spawnTargets
      : legalTargets

  return (
    <main className="relative h-screen overflow-hidden bg-slate-900 text-white">
      <TimerSetupPanel
        isGameStarted={isGameStarted}
        timerEnabled={timerEnabled}
        setTimerEnabled={setTimerEnabled}
        reserveOption={reserveOption}
        setReserveOption={setReserveOption}
        customReserveMinutes={customReserveMinutes}
        setCustomReserveMinutes={setCustomReserveMinutes}
        RESERVE_OPTIONS={RESERVE_OPTIONS}
        formatClock={formatClock}
        currentReserveSeconds={getCurrentReserveSeconds()}
      />

      <MatchLogButton
        isGameStarted={isGameStarted}
        matchLog={matchLog}
        onOpen={openMatchLog}
      />

      <div
        className={
          isGameStarted
            ? 'grid h-full grid-cols-[220px_1fr_220px] items-center gap-3 px-3'
            : 'grid h-full grid-cols-[240px_1fr_240px] items-center gap-4 px-4'
        }
      >
        <SidePanel
          color="BLACK"
          army={blackArmy}
          isReady={blackReady}
          setReady={setBlackReady}
          score={blackScore}
          moves={blackMoves}
          MOVE_LIMIT={MOVE_LIMIT}
          isGameStarted={isGameStarted}
          isWhitePanel={false}
          whiteArmy={whiteArmy}
          blackArmy={blackArmy}
          rollPiece={rollPiece}
          moveUp={moveUp}
          moveDown={moveDown}
          getQueueLabel={getQueueLabel}
          calculateMaterialTotal={calculateMaterialTotal}
          timerEnabled={timerEnabled}
          activeTimerColor={activeTimerColor}
          timerState={timerState}
          hasReserveEnabled={hasReserveEnabled}
          formatClock={formatClock}
          seizureAction={seizureAction}
          timeoutStatus={timeoutStatus}
          pendingInitialSupportColor={pendingInitialSupportColor}
          initialSupportQueues={initialSupportQueues}
          pendingSpawnColor={pendingSpawnColor}
          getSpawnTargets={getSpawnTargets}
          pendingHomeAttack={pendingHomeAttack}
        />

        <div className="flex items-center justify-center">
          <Board
            pieces={pieces}
            selectedPieceId={selectedPieceId}
            legalTargets={boardLegalTargets}
            onSquareClick={handleSquareClick}
            whiteHome={whiteHome}
            blackHome={blackHome}
          />
        </div>

        <SidePanel
          color="WHITE"
          army={whiteArmy}
          isReady={whiteReady}
          setReady={setWhiteReady}
          score={whiteScore}
          moves={whiteMoves}
          MOVE_LIMIT={MOVE_LIMIT}
          isGameStarted={isGameStarted}
          isWhitePanel={true}
          whiteArmy={whiteArmy}
          blackArmy={blackArmy}
          rollPiece={rollPiece}
          moveUp={moveUp}
          moveDown={moveDown}
          getQueueLabel={getQueueLabel}
          calculateMaterialTotal={calculateMaterialTotal}
          timerEnabled={timerEnabled}
          activeTimerColor={activeTimerColor}
          timerState={timerState}
          hasReserveEnabled={hasReserveEnabled}
          formatClock={formatClock}
          seizureAction={seizureAction}
          timeoutStatus={timeoutStatus}
          pendingInitialSupportColor={pendingInitialSupportColor}
          initialSupportQueues={initialSupportQueues}
          pendingSpawnColor={pendingSpawnColor}
          getSpawnTargets={getSpawnTargets}
          pendingHomeAttack={pendingHomeAttack}
        />
      </div>

      <WinnerModal
        winner={winner}
        blackScore={blackScore}
        whiteScore={whiteScore}
        onViewLog={openMatchLog}
        onRestart={resetGame}
      />

      <MatchLogModal
        isOpen={isMatchLogOpen}
        matchLog={matchLog}
        onClose={closeMatchLog}
        onCopy={copyMatchLogText}
      />
    </main>
  )
}

export default App