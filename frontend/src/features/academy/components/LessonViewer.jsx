import { useState } from 'react'
import TutorialBoard from './TutorialBoard.jsx'

function LessonViewer({
  lesson,
  previousLesson,
  nextLesson,
  completed,
  onBackToAcademy,
  onPrevious,
  onNext,
  onComplete,
}) {
  const [exerciseCompleted, setExerciseCompleted] = useState(
    !lesson.exercise || completed
  )

  function handleContinue() {
    onComplete(lesson.id, nextLesson?.id || null)

    if (nextLesson) {
      onNext(nextLesson.id)
    }
  }

  return (
    <article className="mx-auto max-w-4xl">
      <button
        type="button"
        onClick={onBackToAcademy}
        className="mb-5 text-sm font-semibold text-slate-400 transition hover:text-amber-300"
      >
        ← Back to Academy
      </button>

      <header className="rounded-3xl border border-slate-700 bg-slate-800/80 p-6 shadow-xl md:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-400/10 text-2xl text-amber-300">
            {lesson.icon}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
              Lesson {lesson.number} · {lesson.duration}
            </p>

            <h1 className="mt-2 text-3xl font-black text-white">
              {lesson.title}
            </h1>

            <p className="mt-3 leading-7 text-slate-300">
              {lesson.summary}
            </p>
          </div>
        </div>
      </header>

      <div className="mt-6 space-y-4">
        {lesson.sections.map(section => (
          <section
            key={section.heading}
            className="rounded-2xl border border-slate-700 bg-slate-800/60 p-5"
          >
            <h2 className="text-lg font-bold text-white">
              {section.heading}
            </h2>

            <p className="mt-2 leading-7 text-slate-300">
              {section.text}
            </p>
          </section>
        ))}
      </div>

      <section className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/5 p-5">
        <h2 className="font-bold text-amber-300">
          Remember
        </h2>

        <ul className="mt-3 space-y-2">
          {lesson.keyPoints.map(point => (
            <li
              key={point}
              className="flex gap-3 text-sm leading-6 text-slate-300"
            >
              <span className="text-amber-300">◆</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {lesson.exercise && (
        <div className="mt-6">
          <TutorialBoard
            key={lesson.id}
            exercise={lesson.exercise}
            onComplete={() => setExerciseCompleted(true)}
          />
        </div>
      )}

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-700 pt-6">
        <button
          type="button"
          onClick={() => previousLesson && onPrevious(previousLesson.id)}
          disabled={!previousLesson}
          className="rounded-xl border border-slate-700 px-4 py-2.5 font-semibold text-slate-300 transition hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-30"
        >
          ← Previous
        </button>

        <button
          type="button"
          onClick={handleContinue}
          disabled={!exerciseCompleted}
          className="rounded-xl bg-amber-400 px-5 py-2.5 font-bold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
        >
          {nextLesson
            ? completed
              ? 'Next lesson →'
              : 'Complete and continue →'
            : 'Complete Academy ✓'}
        </button>
      </footer>
    </article>
  )
}

export default LessonViewer
