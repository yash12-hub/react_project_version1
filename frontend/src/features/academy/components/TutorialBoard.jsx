import { useEffect, useState } from 'react'

import Board from '../../../components/board/Board.jsx'
import { getLegalTargets } from '../../../engine/moveEngine.js'

const SAMPLE_DRAFTS = [
  {
    tier: 'B',
    white: 'HORSE',
    black: 'CAMEL',
  },
  {
    tier: 'D',
    white: 'BULL ×2',
    black: 'SOLDIER ×3',
  },
  {
    tier: 'C',
    white: 'ANTELOPE',
    black: 'SKUNK',
  },
]

function TutorialBoard({ exercise, onComplete }) {
  const [pieces, setPieces] = useState([])
  const [selectedPieceId, setSelectedPieceId] = useState(null)
  const [legalTargets, setLegalTargets] = useState([])
  const [completed, setCompleted] = useState(false)

  const [draftResult, setDraftResult] = useState(null)
  const [selectedChoiceId, setSelectedChoiceId] = useState(null)
  const [exerciseMessage, setExerciseMessage] = useState('')

  useEffect(() => {
    setPieces(exercise?.pieces || [])
    setSelectedPieceId(null)
    setLegalTargets([])
    setCompleted(false)
    setDraftResult(null)
    setSelectedChoiceId(null)
    setExerciseMessage('')
  }, [exercise])

  if (!exercise) return null

  function markComplete() {
    if (completed) return

    setCompleted(true)
    onComplete?.()
  }

  function clearSelection() {
    setSelectedPieceId(null)
    setLegalTargets([])
  }

  function resetExercise() {
  setPieces(exercise?.pieces || [])
  setSelectedPieceId(null)
  setLegalTargets([])
  setCompleted(false)
  setExerciseMessage('')
}

  function handleBoardSquareClick(square) {
  if (completed) return

  if (exercise.type === 'SELECT_SQUARE') {
    if (square === exercise.targetSquare) {
      markComplete()
    } else {
      setExerciseMessage(
        `That is ${square}. Try the highlighted target square.`
      )
    }

    return
  }

  if (exercise.type === 'SPAWN_PIECE') {
    const validSpawnSquare =
      exercise.highlightedSquares?.includes(square)

    if (!validSpawnSquare) {
      setExerciseMessage(
        'Choose one of the highlighted launch pads.'
      )
      return
    }

    const newPiece = {
      ...exercise.spawnPiece,
      square,
    }

    setPieces(currentPieces => [
      ...currentPieces.filter(piece => piece.square !== square),
      newPiece,
    ])

    setExerciseMessage('The piece has entered the board.')

    if (
      !exercise.targetSquare ||
      square === exercise.targetSquare
    ) {
      markComplete()
    }

    return
  }

  if (exercise.type !== 'MOVE_PIECE') return

  const selectedPiece = pieces.find(
    piece => piece.id === selectedPieceId
  )

  const clickedPiece = pieces.find(
    piece => piece.square === square
  )

  const selectedTarget = legalTargets.find(
    target => target.square === square
  )

  if (selectedPiece && selectedTarget) {
    const nextPieces = pieces
      .filter(piece => {
        if (piece.id === selectedPiece.id) return true

        return piece.square !== square
      })
      .map(piece => {
        if (piece.id !== selectedPiece.id) return piece

        return {
          ...piece,
          square,
        }
      })

    setPieces(nextPieces)
    clearSelection()

    if (square === exercise.targetSquare) {
      setExerciseMessage(
        `Correct! The piece moved to ${square}.`
      )

      markComplete()
    } else {
      setExerciseMessage(
        `${square} is a legal move, but it is not the lesson target. Reset the exercise and try ${exercise.targetSquare}.`
      )
    }

    return
  }

  if (clickedPiece) {
    if (
      exercise.actingColor &&
      clickedPiece.color !== exercise.actingColor
    ) {
      setExerciseMessage(
        `This exercise is controlled by ${exercise.actingColor}.`
      )
      return
    }

    setSelectedPieceId(clickedPiece.id)

    const calculatedTargets = getLegalTargets(
      clickedPiece,
      pieces,
      {
        teamMoveCount: 0,
        moveLimit: 8,
      }
    )

    // Show every natural legal move.
    // Do not filter the piece down to only the lesson answer.
    setLegalTargets(calculatedTargets)

    setExerciseMessage(
      `Selected ${clickedPiece.type}. Choose a highlighted legal square.`
    )

    return
  }

  clearSelection()
  setExerciseMessage('Select the tutorial piece first.')
}

  function handleDraftRoll() {
    if (completed) return

    const randomResult =
      SAMPLE_DRAFTS[
        Math.floor(Math.random() * SAMPLE_DRAFTS.length)
      ]

    setDraftResult(randomResult)
    markComplete()
  }

  function handleChoice(choice) {
    if (completed) return

    setSelectedChoiceId(choice.id)

    if (choice.correct) {
      markComplete()
    }
  }

  if (exercise.type === 'DRAFT_ROLL') {
    return (
      <section className="rounded-2xl border border-slate-700 bg-slate-950/60 p-5">
        <p className="text-sm font-semibold text-amber-300">
          Interactive exercise
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-300">
          {exercise.instruction}
        </p>

        {draftResult ? (
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-800 p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Selected tier
              </p>

              <p className="mt-2 text-3xl font-black text-amber-300">
                {draftResult.tier}
              </p>
            </div>

            <div className="rounded-xl bg-slate-100 p-4 text-center text-slate-900">
              <p className="text-xs uppercase tracking-wider text-slate-500">
                White
              </p>

              <p className="mt-2 font-black">
                {draftResult.white}
              </p>
            </div>

            <div className="rounded-xl bg-slate-900 p-4 text-center text-white ring-1 ring-slate-600">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Black
              </p>

              <p className="mt-2 font-black">
                {draftResult.black}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-slate-700 p-6 text-center text-sm text-slate-400">
            Roll to select a tier and receive both draft results.
          </div>
        )}

        <button
          type="button"
          onClick={handleDraftRoll}
          disabled={completed}
          className="mt-5 rounded-xl bg-amber-400 px-4 py-2.5 font-bold text-slate-950 transition hover:bg-amber-300 disabled:cursor-default disabled:bg-emerald-400"
        >
          {completed ? 'Draft completed ✓' : 'Roll sample draft'}
        </button>

        {completed && (
          <p className="mt-4 rounded-xl bg-emerald-500/10 p-3 text-sm font-semibold text-emerald-300">
            {exercise.successMessage}
          </p>
        )}
      </section>
    )
  }

  if (exercise.type === 'SCORE_CHOICE') {
    return (
      <section className="rounded-2xl border border-slate-700 bg-slate-950/60 p-5">
        <p className="text-sm font-semibold text-amber-300">
          Interactive exercise
        </p>

        <p className="mt-2 text-sm leading-6 text-slate-300">
          {exercise.instruction}
        </p>

        <div className="mt-5 grid gap-3">
          {exercise.choices.map(choice => {
            const selected = selectedChoiceId === choice.id

            return (
              <button
                key={choice.id}
                type="button"
                onClick={() => handleChoice(choice)}
                disabled={completed}
                className={[
                  'rounded-xl border px-4 py-3 text-left font-semibold transition',
                  selected && choice.correct
                    ? 'border-emerald-400 bg-emerald-400/10 text-emerald-300'
                    : selected
                      ? 'border-red-400 bg-red-400/10 text-red-300'
                      : 'border-slate-700 bg-slate-800 text-white hover:border-amber-400',
                ].join(' ')}
              >
                {choice.label}
              </button>
            )
          })}
        </div>

        {selectedChoiceId && !completed && (
          <p className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm font-semibold text-red-300">
            That result does not reach the target score. Try again.
          </p>
        )}

        {completed && (
          <p className="mt-4 rounded-xl bg-emerald-500/10 p-3 text-sm font-semibold text-emerald-300">
            {exercise.successMessage}
          </p>
        )}
      </section>
    )
  }

  const tutorialLegalTargets =
  exercise.type === 'SELECT_SQUARE' ||
  exercise.type === 'SPAWN_PIECE'
    ? (exercise.highlightedSquares || []).map(square => ({
        square,
        kind: 'move',
      }))
    : legalTargets

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-950/60 p-4">
      <div className="mb-4">
        <p className="text-sm font-semibold text-amber-300">
          Interactive exercise
        </p>

        <p className="mt-1 text-sm leading-6 text-slate-300">
          {exercise.instruction}
        </p>

        {exercise.type === 'MOVE_PIECE' && !selectedPieceId && (
          <p className="mt-2 text-xs text-slate-500">
            First select the piece. Its real legal moves will appear
            on the board.
          </p>
        )}

        {exercise.type === 'MOVE_PIECE' && selectedPieceId && (
          <p className="mt-2 text-xs text-amber-300">
            Now select one of the highlighted legal squares.
          </p>
        )}
      </div>

      <div className="flex justify-center overflow-auto rounded-xl bg-slate-900 p-3">
        <Board
          pieces={pieces}
          selectedPieceId={selectedPieceId}
          legalTargets={tutorialLegalTargets}
          onSquareClick={handleBoardSquareClick}
          whiteHome={
            exercise.homeSquares?.[0] || null
          }
          blackHome={
            exercise.homeSquares?.[1] || null
          }
        />
      </div>

      {exerciseMessage && !completed && (
  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-800 p-3">
    <p className="text-sm font-semibold text-slate-300">
      {exerciseMessage}
    </p>

    {(exercise.type === 'MOVE_PIECE' ||
      exercise.type === 'SPAWN_PIECE') && (
      <button
        type="button"
        onClick={resetExercise}
        className="rounded-lg border border-slate-600 px-3 py-1.5 text-xs font-bold text-white transition hover:border-amber-400"
      >
        Reset exercise
      </button>
    )}
  </div>
)}

{completed && (
  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-500/10 p-3">
    <p className="text-sm font-semibold text-emerald-300">
      {exercise.successMessage}
    </p>

    <button
      type="button"
      onClick={resetExercise}
      className="rounded-lg border border-emerald-500/40 px-3 py-1.5 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/10"
    >
      Replay exercise
    </button>
  </div>
)}
    </section>
  )
}

export default TutorialBoard