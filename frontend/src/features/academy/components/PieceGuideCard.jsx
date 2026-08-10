function PieceGuideCard({
  piece,
  selected,
  onSelect,
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(piece)}
      className={[
        'w-full border p-4 text-left transition',
        selected
          ? 'border-white bg-slate-800 text-white'
          : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:bg-slate-800',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <div
          className={[
            'flex h-10 w-10 shrink-0 items-center justify-center border font-black',
            selected
              ? 'border-slate-300 bg-white text-slate-950'
              : 'border-slate-600 bg-slate-950 text-white',
          ].join(' ')}
        >
          {piece.name.slice(0, 1)}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-black text-white">
                {piece.name}
              </h3>

              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                {piece.variants.join(' · ')}
              </p>
            </div>

            <div className="flex shrink-0 gap-1">
              <span className="border border-slate-600 bg-slate-950 px-2 py-1 text-[10px] font-black text-slate-300">
                {piece.tier}
              </span>

              {piece.comboCount > 1 && (
                <span className="border border-slate-600 bg-slate-950 px-2 py-1 text-[10px] font-black text-slate-300">
                  ×{piece.comboCount}
                </span>
              )}
            </div>
          </div>

          <p className="mt-3 text-sm leading-5 text-slate-400">
            {piece.movement}
          </p>

          <p
            className={[
              'mt-3 text-xs font-bold uppercase tracking-wider',
              selected
                ? 'text-white'
                : 'text-slate-600',
            ].join(' ')}
          >
            {selected
              ? 'Currently viewing'
              : 'Select to inspect'}
          </p>
        </div>
      </div>
    </button>
  )
}

export default PieceGuideCard