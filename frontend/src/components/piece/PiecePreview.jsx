import Piece from './Piece.jsx'
import { PIECE_CATALOG } from '../../engine/pieceCatalog.js'

function PiecePreview({ type }) {
  const pieceInfo = PIECE_CATALOG[type]

  if (!pieceInfo) {
    return (
      <div className="rounded-lg bg-red-900/60 p-2 text-xs text-red-100">
        Missing catalog entry: {type}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-3 rounded-lg bg-slate-800/80 p-2 shadow">
      <Piece type={type} color="WHITE" />

      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-100">
          {pieceInfo.name}
        </div>

        <div className="text-xs text-slate-400">
          Tier {pieceInfo.tier} · {(pieceInfo.points / 100).toFixed(2)} pts
        </div>
      </div>
    </div>
  )
}

export default PiecePreview