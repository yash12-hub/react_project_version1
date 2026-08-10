function LessonCard({
  lesson,
  completed,
  current,
  onOpen,
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(lesson.id)}
      className={[
        'group w-full rounded-2xl border p-4 text-left transition',
        'hover:-translate-y-0.5 hover:border-amber-400/60 hover:bg-slate-800',
        current
          ? 'border-amber-400 bg-amber-400/10'
          : 'border-slate-700 bg-slate-800/70',
      ].join(' ')}
    >
      <div className="flex items-start gap-4">
        <div
          className={[
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl',
            completed
              ? 'bg-emerald-500/20 text-emerald-300'
              : current
                ? 'bg-amber-500/20 text-amber-300'
                : 'bg-slate-700 text-slate-300',
          ].join(' ')}
        >
          {completed ? '✓' : lesson.icon}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Lesson {lesson.number}
              </p>

              <h3 className="mt-1 font-bold text-white">
                {lesson.title}
              </h3>
            </div>

            <span className="shrink-0 text-xs text-slate-400">
              {lesson.duration}
            </span>
          </div>

          <p className="mt-2 text-sm leading-6 text-slate-300">
            {lesson.summary}
          </p>

          <div className="mt-3 flex items-center justify-between">
            <span className="rounded-full bg-slate-700 px-2.5 py-1 text-xs text-slate-300">
              {lesson.category}
            </span>

            <span className="text-sm font-semibold text-amber-300 opacity-0 transition-opacity group-hover:opacity-100">
              Open lesson →
            </span>
          </div>
        </div>
      </div>
    </button>
  )
}

export default LessonCard
