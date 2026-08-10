import { useEffect, useState } from 'react'

import {
  ACADEMY_LESSONS,
  FIRST_LESSON_ID,
  PIECE_GUIDES,
  RULE_SECTIONS,
  getLessonById,
  getNextLesson,
  getPreviousLesson,
} from './academyData.js'

import {
  completeAcademyLesson,
  getAcademyProgress,
  resetAcademyProgress,
  setCurrentAcademyLesson,
  skipAcademy,
  startAcademy,
} from './academyStorage.js'

import AcademyHome from './components/AcademyHome.jsx'
import LessonViewer from './components/LessonViewer.jsx'
import PieceLibrary from './components/PieceLibrary.jsx'

const VIEW_OPTIONS = [
  {
    id: 'HOME',
    label: 'Lessons',
    symbol: '▦',
  },
  {
    id: 'PIECES',
    label: 'Pieces',
    symbol: '♞',
  },
  {
    id: 'RULES',
    label: 'Rules',
    symbol: '◇',
  },
]

function AcademyPage({ onExit }) {
  const [view, setView] = useState('HOME')

  const [progress, setProgress] = useState(() =>
    getAcademyProgress()
  )

  const [currentLessonId, setCurrentLessonId] = useState(
    progress.currentLessonId || FIRST_LESSON_ID
  )

  useEffect(() => {
    if (progress.currentLessonId) {
      setCurrentLessonId(progress.currentLessonId)
    }
  }, [progress.currentLessonId])

  const currentLesson =
    getLessonById(currentLessonId) ||
    getLessonById(FIRST_LESSON_ID)

  const completedLessonCount =
    progress.completedLessonIds.length

  const progressPercentage =
    ACADEMY_LESSONS.length === 0
      ? 0
      : Math.round(
          (completedLessonCount / ACADEMY_LESSONS.length) * 100
        )

  const activeNavigationView =
    view === 'LESSON' ? 'HOME' : view

  function openLesson(lessonId) {
    const selectedLesson = getLessonById(lessonId)

    if (!selectedLesson) return

    const nextProgress = setCurrentAcademyLesson(lessonId)

    setProgress(nextProgress)
    setCurrentLessonId(lessonId)
    setView('LESSON')
  }

  function handleStart() {
    const nextProgress = startAcademy(FIRST_LESSON_ID)

    setProgress(nextProgress)
    setCurrentLessonId(FIRST_LESSON_ID)
    setView('LESSON')
  }

  function handleContinue() {
    const lessonId =
      progress.currentLessonId || FIRST_LESSON_ID

    openLesson(lessonId)
  }

  function handleSkip() {
    const nextProgress = skipAcademy()

    setProgress(nextProgress)
    setView('HOME')
  }

  function handleRestart() {
    resetAcademyProgress()

    const nextProgress = startAcademy(FIRST_LESSON_ID)

    setProgress(nextProgress)
    setCurrentLessonId(FIRST_LESSON_ID)
    setView('LESSON')
  }

  function handleCompleteLesson(lessonId, nextLessonId) {
    const nextProgress = completeAcademyLesson(
      lessonId,
      nextLessonId
    )

    setProgress(nextProgress)

    if (!nextLessonId) {
      setView('HOME')
    }
  }

  function handleNavigation(nextView) {
    if (!VIEW_OPTIONS.some(option => option.id === nextView)) {
      return
    }

    setView(nextView)
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-30 border-b border-slate-700 bg-slate-950/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <button
            type="button"
            onClick={() => setView('HOME')}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center border border-slate-600 bg-slate-900 text-lg font-black text-white">
              Ā
            </div>

            <div>
              <p className="font-black tracking-wide text-white">
                Ārohaṇa-rana
              </p>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Academy
              </p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <div className="hidden border border-slate-700 bg-slate-900 px-3 py-2 sm:block">
              <div className="flex items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <span>
                  {completedLessonCount}/{ACADEMY_LESSONS.length}
                </span>

                <span>{progressPercentage}%</span>
              </div>

              <div className="mt-1 h-1 w-24 overflow-hidden bg-slate-700">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{
                    width: `${progressPercentage}%`,
                  }}
                />
              </div>
            </div>

            {onExit && (
              <button
                type="button"
                onClick={onExit}
                className="border border-slate-600 bg-slate-900 px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-300 transition hover:border-white hover:text-white"
              >
                Exit
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-[65px] hidden h-[calc(100vh-65px)] w-52 shrink-0 border-r border-slate-800 bg-slate-950 lg:block">
          <nav className="space-y-1 p-4">
            <p className="mb-4 text-[10px] font-black uppercase tracking-[0.22em] text-slate-600">
              Training Menu
            </p>

            {VIEW_OPTIONS.map(option => {
              const isActive =
                activeNavigationView === option.id

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() =>
                    handleNavigation(option.id)
                  }
                  className={[
                    'flex w-full items-center gap-3 border-l-2 px-3 py-3 text-left transition',
                    isActive
                      ? 'border-white bg-slate-800 text-white'
                      : 'border-transparent text-slate-400 hover:border-slate-600 hover:bg-slate-900 hover:text-white',
                  ].join(' ')}
                >
                  <span className="flex h-7 w-7 items-center justify-center border border-slate-700 bg-slate-950">
                    {option.symbol}
                  </span>

                  <span className="text-sm font-bold">
                    {option.label}
                  </span>
                </button>
              )
            })}
          </nav>
        </aside>

        <section className="min-w-0 flex-1 px-4 pb-24 pt-6 md:px-7 lg:pb-10">
          {view === 'HOME' && (
            <AcademyHome
              lessons={ACADEMY_LESSONS}
              progress={progress}
              onStart={handleStart}
              onContinue={handleContinue}
              onSkip={handleSkip}
              onRestart={handleRestart}
              onOpenLesson={openLesson}
              onOpenPieces={() => setView('PIECES')}
              onOpenRules={() => setView('RULES')}
            />
          )}

          {view === 'LESSON' && currentLesson && (
            <LessonViewer
              key={currentLesson.id}
              lesson={currentLesson}
              previousLesson={getPreviousLesson(
                currentLesson.id
              )}
              nextLesson={getNextLesson(
                currentLesson.id
              )}
              completed={progress.completedLessonIds.includes(
                currentLesson.id
              )}
              onBackToAcademy={() => setView('HOME')}
              onPrevious={openLesson}
              onNext={openLesson}
              onComplete={handleCompleteLesson}
            />
          )}

          {view === 'PIECES' && (
            <PieceLibrary
              pieces={PIECE_GUIDES}
              onBack={() => setView('HOME')}
            />
          )}

          {view === 'RULES' && (
            <RulesView
              rules={RULE_SECTIONS}
              onBack={() => setView('HOME')}
            />
          )}
        </section>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-700 bg-slate-950/95 px-2 py-2 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-1">
          {VIEW_OPTIONS.map(option => {
            const isActive =
              activeNavigationView === option.id

            return (
              <button
                key={option.id}
                type="button"
                onClick={() =>
                  handleNavigation(option.id)
                }
                className={[
                  'flex flex-col items-center gap-1 border-t-2 px-2 py-2',
                  isActive
                    ? 'border-white bg-slate-800 text-white'
                    : 'border-transparent text-slate-500',
                ].join(' ')}
              >
                <span>{option.symbol}</span>

                <span className="text-[10px] font-bold uppercase tracking-wider">
                  {option.label}
                </span>
              </button>
            )
          })}
        </div>
      </nav>
    </main>
  )
}

function RulesView({ rules, onBack }) {
  return (
    <section className="mx-auto max-w-5xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 text-xs font-bold uppercase tracking-wider text-slate-500 transition hover:text-white lg:hidden"
      >
        ← Back to lessons
      </button>

      <header className="border-b border-slate-700 pb-5">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-slate-600 bg-slate-900 text-lg">
            ◇
          </div>

          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-500">
              Battlefield Reference
            </p>

            <h1 className="mt-1 text-3xl font-black text-white">
              Game Rules
            </h1>

            <p className="mt-2 max-w-2xl leading-6 text-slate-400">
              Review the core phases, scoring methods, and
              battlefield systems of Ārohaṇa-rana.
            </p>
          </div>
        </div>
      </header>

      <div className="mt-6 divide-y divide-slate-800 border-y border-slate-700">
        {rules.map((rule, index) => (
          <article
            key={rule.id}
            className="grid gap-3 py-5 md:grid-cols-[90px_180px_1fr]"
          >
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-600">
              Rule {String(index + 1).padStart(2, '0')}
            </p>

            <h2 className="font-black uppercase tracking-wide text-white">
              {rule.title}
            </h2>

            <p className="text-sm leading-6 text-slate-400">
              {rule.content}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AcademyPage