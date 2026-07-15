import { useState } from 'react'
import { PIECE_CATALOG } from '../../engine/pieceCatalog.js'

function Piece({ type, color }) {
  const [imageFailed, setImageFailed] = useState(false)

  const pieceInfo = PIECE_CATALOG[type]

  if (!pieceInfo) {
    return (
      <div
        title={`Missing catalog entry: ${type}`}
        className="
          flex h-12 w-12 items-center justify-center rounded-full border
          bg-red-900 text-[10px] font-bold text-white shadow-md
        "
      >
        ??
      </div>
    )
  }

  const imageSrc =
    color === 'WHITE'
      ? pieceInfo.whiteImage
      : pieceInfo.blackImage

  const shouldShowImage = imageSrc && !imageFailed

  const fallbackTextColor =
    color === 'WHITE'
      ? 'text-slate-950'
      : 'text-slate-100'

  const outerColor =
    color === 'WHITE'
      ? 'bg-slate-100 border-slate-300'
      : 'bg-slate-950 border-slate-700'

  const materialText =
    typeof pieceInfo.materialScore === 'number'
      ? `${pieceInfo.materialScore} material`
      : typeof pieceInfo.points === 'number'
        ? `${(pieceInfo.points / 100).toFixed(2)} pts`
        : 'No value'

  return (
    <div
      title={`${pieceInfo.name} · Tier ${pieceInfo.tier} · ${materialText}`}
      className={`
        flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border shadow-md
        ${outerColor}
      `}
    >
      {shouldShowImage ? (
        <img
          src={imageSrc}
          alt={pieceInfo.name}
          className="h-10 w-10 object-contain"
          draggable={false}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <span className={`text-[11px] font-bold ${fallbackTextColor}`}>
          {pieceInfo.shortName}
        </span>
      )}
    </div>
  )
}

export default Piece