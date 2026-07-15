import Board from '../components/board/Board.jsx'

function GameScreen({ game }) {
  return (
    <main className="min-h-screen bg-slate-900 flex items-center justify-center">
      <Board {...game} />
    </main>
  )
}

export default GameScreen
