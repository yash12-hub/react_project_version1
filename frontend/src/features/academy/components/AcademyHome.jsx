import LessonCard from './LessonCard.jsx'
import LessonProgress from './LessonProgress.jsx'

function AcademyHome({
  lessons,
  progress,
  onStart,
  onContinue,
  onSkip,
  onRestart,
  onOpenLesson,
  onOpenPieces,
  onOpenRules,
}) {
  const hasStarted =
    progress.status === 'IN_PROGRESS' ||
    progress.status === 'COMPLETED'

  return (
    <div className="space-y-8">
      <section className="overflow-hidden rounded-3xl border border-amber-400/20 bg-gradient-to-br from-slate-800 via-slate-900 to-amber-950/50 p-6 shadow-2xl md:p-9">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
            Ārohaṇa Academy
          </span>

          <h1 className="mt-5 text-3xl font-black tracking-tight text-white md:text-5xl">
            Learn the battlefield.
            <span className="block text-amber-300">
              Master the ascent.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
            Learn drafting, spawning, movement, homes, scoring, and
            special pieces through short guided lessons.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {!hasStarted && (
              <button
                type="button"
                onClick={onStart}
                className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
              >
                Start Academy
              </button>
            )}

            {hasStarted && (
              <button
                type="button"
                onClick={onContinue}
                className="rounded-xl bg-amber-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-amber-300"
              >
                {progress.status === 'COMPLETED'
                  ? 'Review Academy'
                  : 'Continue Academy'}
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPieces}
              className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 font-semibold text-white transition hover:border-amber-400"
            >
              Piece Library
            </button>

            <button
              type="button"
              onClick={onOpenRules}
              className="rounded-xl border border-slate-600 bg-slate-800 px-5 py-3 font-semibold text-white transition hover:border-amber-400"
            >
              Game Rules
            </button>

            {progress.status === 'NOT_STARTED' && (
              <button
                type="button"
                onClick={onSkip}
                className="rounded-xl px-5 py-3 font-semibold text-slate-400 transition hover:text-white"
              >
                Skip for now
              </button>
            )}
          </div>
        </div>
      </section>

      {hasStarted && (
        <LessonProgress
          lessons={lessons}
          currentLessonId={progress.currentLessonId}
          completedLessonIds={progress.completedLessonIds}
        />
      )}

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
              Beginner course
            </p>

            <h2 className="mt-1 text-2xl font-black text-white">
              Academy Lessons
            </h2>
          </div>

          {hasStarted && (
            <button
              type="button"
              onClick={onRestart}
              className="text-sm font-semibold text-slate-400 transition hover:text-amber-300"
            >
              Restart course
            </button>
          )}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {lessons.map(lesson => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              completed={progress.completedLessonIds.includes(
                lesson.id
              )}
              current={progress.currentLessonId === lesson.id}
              onOpen={onOpenLesson}
            />
          ))}
        </div>
      </section>
    </div>
  )
}

export default AcademyHome