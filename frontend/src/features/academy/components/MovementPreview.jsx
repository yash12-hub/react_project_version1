import { useEffect, useState } from 'react'

import Board from '../../../components/board/Board.jsx'
import { getLegalTargets } from '../../../engine/moveEngine.js'

const PREVIEW_START_SQUARE = 'e5'
const MOVE_LIMIT = 8

function createPreviewPiece(pieceGuide) {
  return {
    id: `academy-preview-${pieceGuide.type}`,
    type: pieceGuide.type,
    color: 'WHITE',
    square: PREVIEW_START_SQUARE,
    powerUsed: false,
  }
}

function MovementPreview({ piece }) {
  const [previewPieces, setPreviewPieces] = useState([])
  const [selectedPieceId, setSelectedPieceId] = useState(null)
  const [legalTargets, setLegalTargets] = useState([])
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!piece) {
      setPreviewPieces([])
      setSelectedPieceId(null)
      setLegalTargets([])
      setMessage('')
      return
    }

    const previewPiece = createPreviewPiece(piece)

    setPreviewPieces([previewPiece])
    setSelectedPieceId(previewPiece.id)

    try {
      const targets = getLegalTargets(
        previewPiece,
        [previewPiece],
        {
          teamMoveCount: 0,
          moveLimit: MOVE_LIMIT,
        }
      )

      setLegalTargets(targets)

      if (targets.length > 0) {
        setMessage(
          `${piece.name} is selected. Choose any highlighted legal square.`
        )
      } else {
        setMessage(
          `${piece.name} does not currently have preview movement implemented in the movement engine.`
        )
      }
    } catch (error) {
      console.error(
        `Unable to preview ${piece.type} movement:`,
        error
      )

      setLegalTargets([])
      setMessage(
        `${piece.name} cannot be previewed until its movement rule is implemented.`
      )
    }
  }, [piece])

  if (!piece) return null

  function calculateTargets(previewPiece, currentPieces) {
    try {
      return getLegalTargets(
        previewPiece,
        currentPieces,
        {
          teamMoveCount: 0,
          moveLimit: MOVE_LIMIT,
        }
      )
    } catch (error) {
      console.error(
        `Unable to calculate ${piece.type} movement:`,
        error
      )

      return []
    }
  }

  function handleSquareClick(square) {
    const selectedPiece = previewPieces.find(
      currentPiece => currentPiece.id === selectedPieceId
    )

    const clickedPiece = previewPieces.find(
      currentPiece => currentPiece.square === square
    )

    const selectedTarget = legalTargets.find(
      target => target.square === square
    )

    if (selectedPiece && selectedTarget) {
      const movedPieces = previewPieces.map(currentPiece => {
        if (currentPiece.id !== selectedPiece.id) {
          return currentPiece
        }

        return {
          ...currentPiece,
          square,
        }
      })

      const movedPiece = movedPieces.find(
        currentPiece => currentPiece.id === selectedPiece.id
      )

      setPreviewPieces(movedPieces)
      setSelectedPieceId(movedPiece.id)

      const nextTargets = calculateTargets(
        movedPiece,
        movedPieces
      )

      setLegalTargets(nextTargets)
      setMessage(
        `${piece.name} moved to ${square}. Its legal moves from the new position are now highlighted.`
      )

      return
    }

    if (clickedPiece) {
      setSelectedPieceId(clickedPiece.id)

      const targets = calculateTargets(
        clickedPiece,
        previewPieces
      )

      setLegalTargets(targets)

      if (targets.length > 0) {
        setMessage(
          `${piece.name} selected. Choose a highlighted square.`
        )
      } else {
        setMessage(
          `${piece.name} has no legal moves from this position.`
        )
      }

      return
    }

    setMessage(
      `Select ${piece.name} or choose one of its highlighted legal squares.`
    )
  }

  function resetPreview() {
    const previewPiece = createPreviewPiece(piece)
    const targets = calculateTargets(
      previewPiece,
      [previewPiece]
    )

    setPreviewPieces([previewPiece])
    setSelectedPieceId(previewPiece.id)
    setLegalTargets(targets)

    if (targets.length > 0) {
      setMessage(
        `${piece.name} returned to ${PREVIEW_START_SQUARE}. Choose any highlighted legal square.`
      )
    } else {
      setMessage(
        `${piece.name} does not currently have preview movement implemented in the movement engine.`
      )
    }
  }

  return (
    <section className="border border-slate-700 bg-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center border border-slate-600 bg-slate-950 font-black text-white">
            {piece.name.slice(0, 1)}
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
              Movement Training
            </p>

            <h2 className="font-black text-white">
              {piece.name}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="border border-slate-700 bg-slate-950 px-2 py-1 text-xs font-black text-slate-300">
            Tier {piece.tier}
          </span>

          {piece.comboCount > 1 && (
            <span className="border border-slate-700 bg-slate-950 px-2 py-1 text-xs font-black text-slate-300">
              ×{piece.comboCount}
            </span>
          )}

          <button
            type="button"
            onClick={resetPreview}
            className="border border-slate-600 bg-slate-950 px-3 py-1 text-xs font-bold text-slate-300 transition hover:border-white hover:text-white"
          >
            Reset
          </button>
        </div>
      </header>

      <div className="border-b border-slate-800 bg-slate-950/50 px-4 py-3">
        <p className="text-sm leading-6 text-slate-300">
          {message}
        </p>
      </div>

      <div className="flex justify-center overflow-auto bg-slate-950 p-3">
        <Board
          pieces={previewPieces}
          selectedPieceId={selectedPieceId}
          legalTargets={legalTargets}
          onSquareClick={handleSquareClick}
          whiteHome={null}
          blackHome={null}
        />
      </div>

      <footer className="border-t border-slate-700 px-4 py-3">
        <p className="text-[10px] font-black uppercase tracking-[0.18em] text-slate-500">
          Movement Rule
        </p>

        <p className="mt-1 text-sm leading-6 text-slate-300">
          {piece.movement}
        </p>
      </footer>
    </section>
  )
}

export default MovementPreview