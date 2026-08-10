const STORAGE_KEY = 'arohana-academy-progress'

const DEFAULT_PROGRESS = {
  status: 'NOT_STARTED',
  currentLessonId: null,
  completedLessonIds: [],
  skipped: false,
}

function canUseStorage() {
  return typeof window !== 'undefined' && Boolean(window.localStorage)
}

export function getAcademyProgress() {
  if (!canUseStorage()) {
    return DEFAULT_PROGRESS
  }

  try {
    const savedProgress = window.localStorage.getItem(STORAGE_KEY)

    if (!savedProgress) {
      return DEFAULT_PROGRESS
    }

    const parsedProgress = JSON.parse(savedProgress)

    return {
      ...DEFAULT_PROGRESS,
      ...parsedProgress,
      completedLessonIds: Array.isArray(parsedProgress.completedLessonIds)
        ? parsedProgress.completedLessonIds
        : [],
    }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveAcademyProgress(progress) {
  if (!canUseStorage()) return

  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      ...DEFAULT_PROGRESS,
      ...progress,
    })
  )
}

export function startAcademy(firstLessonId) {
  const currentProgress = getAcademyProgress()

  const nextProgress = {
    ...currentProgress,
    status: 'IN_PROGRESS',
    currentLessonId:
      currentProgress.currentLessonId || firstLessonId,
    skipped: false,
  }

  saveAcademyProgress(nextProgress)

  return nextProgress
}

export function skipAcademy() {
  const currentProgress = getAcademyProgress()

  const nextProgress = {
    ...currentProgress,
    status: 'SKIPPED',
    skipped: true,
  }

  saveAcademyProgress(nextProgress)

  return nextProgress
}

export function completeAcademyLesson(lessonId, nextLessonId = null) {
  const currentProgress = getAcademyProgress()

  const completedLessonIds = currentProgress.completedLessonIds.includes(
    lessonId
  )
    ? currentProgress.completedLessonIds
    : [...currentProgress.completedLessonIds, lessonId]

  const nextProgress = {
    ...currentProgress,
    status: nextLessonId ? 'IN_PROGRESS' : 'COMPLETED',
    currentLessonId: nextLessonId || lessonId,
    completedLessonIds,
    skipped: false,
  }

  saveAcademyProgress(nextProgress)

  return nextProgress
}

export function setCurrentAcademyLesson(lessonId) {
  const currentProgress = getAcademyProgress()

  const nextProgress = {
    ...currentProgress,
    status:
      currentProgress.status === 'COMPLETED'
        ? 'COMPLETED'
        : 'IN_PROGRESS',
    currentLessonId: lessonId,
  }

  saveAcademyProgress(nextProgress)

  return nextProgress
}

export function resetAcademyProgress() {
  saveAcademyProgress(DEFAULT_PROGRESS)

  return DEFAULT_PROGRESS
}