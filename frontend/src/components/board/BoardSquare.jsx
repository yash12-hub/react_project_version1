function BoardSquare({
  isDark,
  isSelected = false,
  highlightKind = null,
  isWhiteHome = false,
  isBlackHome = false,
  onClick,
  children,
}) {
  const highlightClass =
    highlightKind === 'capture'
      ? 'ring-4 ring-red-500 ring-inset'
      : highlightKind === 'swap'
        ? 'ring-4 ring-purple-500 ring-inset'
        : highlightKind === 'move'
          ? 'ring-4 ring-emerald-400 ring-inset'
          : ''

  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        relative h-14 w-16
        ${isDark ? 'bg-amber-900' : 'bg-amber-100'}
        ${isSelected ? 'outline outline-4 outline-cyan-400' : ''}
        ${highlightClass}
      `}
    >
      {isWhiteHome && (
        <div className="absolute h-6 w-6 rounded-full bg-white opacity-80" />
      )}

      {isBlackHome && (
        <div className="absolute h-6 w-6 rounded-full bg-black opacity-80" />
      )}

      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </button>
  )
}

export default BoardSquare