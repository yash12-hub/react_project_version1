import BoardSquare from './BoardSquare.jsx'
import Piece from '../piece/Piece.jsx'

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']
const mainRanks = [9, 8, 7, 6, 5, 4, 3, 2, 1]
const launchFiles = ['d', 'e', 'f']

function Board({
  pieces,
  selectedPieceId,
  legalTargets = [],
  onSquareClick,
  whiteHome,
  blackHome,
}) {
  function renderSquare(coordinate, rank, fileIndex) {
    const isDark = (rank + fileIndex) % 2 === 0
    const piece = pieces.find(piece => piece.square === coordinate)
    const isSelected = piece?.id === selectedPieceId
    const highlight = legalTargets.find(target => target.square === coordinate)

    const isWolf = piece?.type === 'WOLF'

// Wolf is always invisible.
// Even when selected, only its legal targets show.
// Even when capturable, the capture highlight shows,
// but the Wolf icon itself stays hidden.
const shouldShowPiece =
  piece &&
  !isWolf

    return (
      <BoardSquare
        key={coordinate}
        isDark={isDark}
        isWhiteHome={coordinate === whiteHome}
        isBlackHome={coordinate === blackHome}
        isSelected={isSelected}
        highlightKind={highlight?.kind}
        onClick={() => onSquareClick(coordinate)}
      >
        {shouldShowPiece && (
          <Piece type={piece.type} color={piece.color} />
        )}
      </BoardSquare>
    )
  }

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-[32px_repeat(9,4rem)]">
        <div className="flex items-center justify-center text-sm text-slate-400">
          10
        </div>

        {files.map((file, fileIndex) => {
          const rank = 10
          const coordinate = `${file}${rank}`

          if (!launchFiles.includes(file)) {
            return <div key={file} className="h-14 w-16" />
          }

          return renderSquare(coordinate, rank, fileIndex)
        })}
      </div>

      <div>
        {mainRanks.map(rank => (
          <div
            key={rank}
            className="grid grid-cols-[32px_repeat(9,4rem)]"
          >
            <div className="flex items-center justify-center text-sm text-slate-400">
              {rank}
            </div>

            {files.map((file, fileIndex) => {
              const coordinate = `${file}${rank}`

              return renderSquare(coordinate, rank, fileIndex)
            })}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[32px_repeat(9,4rem)]">
        <div className="flex items-center justify-center text-sm text-slate-400">
          0
        </div>

        {files.map((file, fileIndex) => {
          const rank = 0
          const coordinate = `${file}${rank}`

          if (!launchFiles.includes(file)) {
            return <div key={file} className="h-14 w-16" />
          }

          return renderSquare(coordinate, rank, fileIndex)
        })}
      </div>

      <div className="mt-1 grid grid-cols-[32px_repeat(9,4rem)]">
        <div />

        {files.map(file => (
          <div
            key={file}
            className="text-center text-sm text-slate-400"
          >
            {file}
          </div>
        ))}
      </div>
    </div>
  )
}

export default Board