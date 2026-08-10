import { useMemo, useState } from 'react'
import PieceGuideCard from './PieceGuideCard.jsx'
import MovementPreview from './MovementPreview.jsx'

const FILTERS = [
  'ALL',
  'CLASSIC',
  'MAGICAL',
  'S',
  'A',
  'B',
  'C',
  'D',
  'COMBO',
]

function PieceLibrary({ pieces, onBack }) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [selectedPiece, setSelectedPiece] = useState(pieces[0] || null)

  const filteredPieces = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    return pieces.filter(piece => {
      const matchesSearch =
        !normalizedSearch ||
        piece.name.toLowerCase().includes(normalizedSearch) ||
        piece.type.toLowerCase().includes(normalizedSearch)

      const matchesFilter =
        filter === 'ALL' ||
        piece.tier === filter ||
        (filter === 'CLASSIC' &&
          piece.variants.includes('Classic')) ||
        (filter === 'MAGICAL' &&
          piece.variants.includes('Magical')) ||
        (filter === 'COMBO' && piece.comboCount > 1)

      return matchesSearch && matchesFilter
    })
  }, [pieces, search, filter])

  return (
    <div>
      <button
        type="button"
        onClick={onBack}
        className="mb-5 text-sm font-semibold text-slate-400 transition hover:text-amber-300"
      >
        ← Back to Academy
      </button>

      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
          Piece reference
        </p>

        <h1 className="mt-2 text-3xl font-black text-white">
          Piece Library
        </h1>

        <p className="mt-3 max-w-2xl leading-7 text-slate-300">
          Browse piece tiers, combo counts, movement, capture
          behavior, strengths, and special abilities.
        </p>
      </header>

      <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-800/70 p-4">
        <input
          value={search}
          onChange={event => setSearch(event.target.value)}
          placeholder="Search pieces..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-amber-400"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          {FILTERS.map(filterOption => (
            <button
              key={filterOption}
              type="button"
              onClick={() => setFilter(filterOption)}
              className={[
                'rounded-full px-3 py-1.5 text-xs font-semibold transition',
                filter === filterOption
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600',
              ].join(' ')}
            >
              {filterOption}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="max-h-[650px] space-y-3 overflow-y-auto pr-1">
          {filteredPieces.length > 0 ? (
            filteredPieces.map(piece => (
              <PieceGuideCard
                key={piece.type}
                piece={piece}
                selected={selectedPiece?.type === piece.type}
                onSelect={setSelectedPiece}
              />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-700 p-8 text-center text-slate-400">
              No pieces match this filter.
            </div>
          )}
        </div>

        {selectedPiece && (
          <div className="space-y-4">
            <MovementPreview piece={selectedPiece} />

            <section className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
              <dl className="space-y-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Capture
                  </dt>

                  <dd className="mt-1 text-sm leading-6 text-slate-300">
                    {selectedPiece.capture}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Ability
                  </dt>

                  <dd className="mt-1 text-sm leading-6 text-slate-300">
                    {selectedPiece.ability}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Strength
                  </dt>

                  <dd className="mt-1 text-sm leading-6 text-emerald-300">
                    {selectedPiece.strengths}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Limitation
                  </dt>

                  <dd className="mt-1 text-sm leading-6 text-rose-300">
                    {selectedPiece.limitations}
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        )}
      </div>
    </div>
  )
}

export default PieceLibrary
