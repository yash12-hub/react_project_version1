function LessonProgress({
  lessons,
  currentLessonId,
  completedLessonIds,
}) {
  const currentIndex = lessons.findIndex(
    lesson => lesson.id === currentLessonId
  )

  const completedCount = completedLessonIds.length

  const progressPercentage =
    lessons.length === 0
      ? 0
      : Math.round((completedCount / lessons.length) * 100)

  return (
    <section className="rounded-2xl border border-slate-700 bg-slate-800/80 p-4 shadow-lg">
      <div className="mb-3 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-white">
            Academy Progress
          </p>

          <p className="text-xs text-slate-400">
            {completedCount} of {lessons.length} lessons completed
          </p>
        </div>

        <span className="text-sm font-bold text-amber-300">
          {progressPercentage}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="mt-4 flex gap-2">
        {lessons.map((lesson, index) => {
          const isCompleted = completedLessonIds.includes(lesson.id)
          const isCurrent = lesson.id === currentLessonId
          const isReached = index <= currentIndex

          return (
            <div
              key={lesson.id}
              title={lesson.title}
              className={[
                'h-2 flex-1 rounded-full transition-colors',
                isCompleted
                  ? 'bg-emerald-400'
                  : isCurrent
                    ? 'bg-amber-300'
                    : isReached
                      ? 'bg-slate-500'
                      : 'bg-slate-700',
              ].join(' ')}
            />
          )
        })}
      </div>
    </section>
  )
}

export default LessonProgress
