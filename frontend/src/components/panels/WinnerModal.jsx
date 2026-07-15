function WinnerModal({
  winner,
  blackScore,
  whiteScore,
  onViewLog,
  onRestart,
}) {
  if (!winner) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="rounded-2xl bg-slate-950 p-8 text-center shadow-2xl">
        <div className="text-3xl font-bold text-amber-300">
          {winner} Wins!
        </div>

        <div className="mt-3 text-sm text-slate-300">
          Final Score — BLACK: {blackScore} | WHITE: {whiteScore}
        </div>

        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={onViewLog}
            className="rounded-lg bg-amber-400 px-5 py-2 font-bold text-black hover:bg-amber-300"
          >
            View Match Log
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="rounded-lg bg-cyan-500 px-5 py-2 font-bold text-black hover:bg-cyan-400"
          >
            Start Again
          </button>
        </div>
      </div>
    </div>
  )
}

export default WinnerModal