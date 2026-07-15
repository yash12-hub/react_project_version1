function TimerStatusPanel({
  color,
  timerEnabled,
  activeTimerColor,
  timerState,
  hasReserveEnabled,
  formatClock,
}) {
  if (!timerEnabled) return null

  const isActive = activeTimerColor === color
  const turnSeconds = timerState.turnRemaining?.[color] ?? 30
  const reserveSeconds = timerState.reserveRemaining?.[color] ?? 0

  const isTurnExpired = turnSeconds <= 0
  const reserveEnabled = hasReserveEnabled()

  return (
    <div
      className={`
        rounded-xl border p-2 text-center text-xs shadow
        ${
          isActive
            ? 'border-amber-400 bg-slate-800'
            : 'border-slate-700 bg-slate-900'
        }
      `}
    >
      <div className="mb-1 font-bold text-slate-300">
        Chamber Clock
      </div>

      <div
        className={`
          text-2xl font-black tracking-[4px]
          ${
            isActive && isTurnExpired
              ? 'text-red-400'
              : isActive
                ? 'text-emerald-300'
                : 'text-slate-500'
          }
        `}
      >
        {formatClock(turnSeconds)}
      </div>

      {reserveEnabled && (
        <div
          className={`
            mt-1 text-sm font-semibold
            ${
              isActive && isTurnExpired
                ? 'text-red-300'
                : 'text-slate-400'
            }
          `}
        >
          Reserve: {formatClock(reserveSeconds)}
        </div>
      )}

      {isActive && isTurnExpired && reserveEnabled && reserveSeconds > 0 && (
        <div className="mt-1 text-[10px] uppercase tracking-wide text-red-300">
          Reserve draining
        </div>
      )}

      {isActive && isTurnExpired && (!reserveEnabled || reserveSeconds <= 0) && (
        <div className="mt-1 text-[10px] uppercase tracking-wide text-red-400">
          Seizure ready
        </div>
      )}
    </div>
  )
}

function SidePanel({
  color,
  army,
  isReady,
  setReady,
  score,
  moves,
  MOVE_LIMIT,
  isGameStarted,
  isWhitePanel,
  whiteArmy,
  blackArmy,
  rollPiece,
  moveUp,
  moveDown,
  getQueueLabel,
  calculateMaterialTotal,
  timerEnabled,
  activeTimerColor,
  timerState,
  hasReserveEnabled,
  formatClock,
  seizureAction,
  timeoutStatus,
  pendingInitialSupportColor,
  initialSupportQueues,
  pendingSpawnColor,
  getSpawnTargets,
  pendingHomeAttack,
}) {
  const frontPiece = army[0]

  return (
    <div className="flex max-h-[96vh] w-full flex-col gap-2 overflow-hidden rounded-2xl bg-slate-950/40 p-2">
      <h2 className="text-center text-base font-black tracking-wide">
        {color}
      </h2>

      {isGameStarted ? (
        <>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-800 p-2 text-center text-xs">
              <div className="text-slate-400">Score</div>
              <div className="text-lg font-black text-amber-300">
                {score}
              </div>
            </div>

            <div className="rounded-lg bg-slate-800 p-2 text-center text-xs">
              <div className="text-slate-400">Moves</div>
              <div className="text-lg font-black text-cyan-300">
                {moves}/{MOVE_LIMIT}
              </div>
            </div>
          </div>

          <TimerStatusPanel
            color={color}
            timerEnabled={timerEnabled}
            activeTimerColor={activeTimerColor}
            timerState={timerState}
            hasReserveEnabled={hasReserveEnabled}
            formatClock={formatClock}
          />

          <div className="flex flex-col gap-1">
            {seizureAction && seizureAction.controller === color && (
              <div className="rounded-lg bg-red-800 p-2 text-center text-[11px] font-bold leading-snug">
                You control {seizureAction.actingColor}'s move
              </div>
            )}

            {seizureAction && seizureAction.actingColor === color && seizureAction.controller !== color && (
              <div className="rounded-lg bg-red-950 p-2 text-center text-[11px] font-bold leading-snug text-red-200">
                {seizureAction.controller} controls your move
              </div>
            )}

            {timeoutStatus?.color === color && (
              <div className="rounded-lg bg-red-700 p-2 text-center text-[11px] font-bold leading-snug">
                {timeoutStatus.message}
              </div>
            )}

            {pendingInitialSupportColor === color && (
              <div className="rounded-lg bg-purple-700 p-2 text-center text-[11px] font-bold leading-snug">
                Place support: {initialSupportQueues[color]?.[0]}
              </div>
            )}

            {pendingSpawnColor === color && (
              <div className="rounded-lg bg-emerald-700 p-2 text-center text-[11px] font-bold leading-snug">
                {getSpawnTargets().length > 0
                  ? `Spawn ${frontPiece}`
                  : `Waiting: ${frontPiece}`}
              </div>
            )}

            {pendingHomeAttack && (
              <div className="rounded-lg bg-yellow-700 p-2 text-center text-[11px] font-bold leading-snug">
                Claim pending at {pendingHomeAttack.square}
              </div>
            )}
          </div>

          <div className="min-h-0 flex-1 rounded-xl bg-slate-800 p-2 text-sm shadow">
            <div className="mb-2 text-center text-xs font-black uppercase tracking-wide text-slate-300">
              Bench Queue
            </div>

            <div className="flex max-h-full flex-col gap-1 overflow-y-auto pr-1">
              {army.length === 0 && (
                <div className="rounded bg-slate-900 p-2 text-center text-xs text-slate-400">
                  Empty
                </div>
              )}

              {army.map((piece, index) => (
                <div
                  key={`${color}-${piece}-${index}`}
                  className="rounded-md bg-slate-900 px-2 py-1 text-xs"
                >
                  {index + 1}. {getQueueLabel(piece, index, true)}
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-800 p-2 text-center text-xs">
              <div className="text-slate-400">Drafted</div>
              <div className="text-lg font-black text-amber-300">
                {army.length}/8
              </div>
            </div>

            <div className="rounded-lg bg-slate-800 p-2 text-center text-xs">
              <div className="text-slate-400">Material</div>
              <div className="text-lg font-black text-cyan-300">
                {calculateMaterialTotal(army).toFixed(1)}
              </div>
            </div>
          </div>

          <button
            onClick={rollPiece}
            disabled={isReady || whiteArmy.length >= 8 || blackArmy.length >= 8}
            className={`rounded-lg p-2 text-sm font-black disabled:cursor-not-allowed disabled:opacity-50 ${
              isWhitePanel
                ? 'bg-cyan-500 text-black hover:bg-cyan-400'
                : 'bg-red-500 text-white hover:bg-red-400'
            }`}
          >
            Roll Both
          </button>

          <div className="min-h-0 flex-1 rounded-xl bg-slate-800 p-2 shadow">
            <div className="mb-2 text-center text-xs font-black uppercase tracking-wide text-slate-300">
              Draft Queue
            </div>

            <div className="flex max-h-full flex-col gap-1 overflow-y-auto pr-1">
              {Array.from({ length: 8 }).map((_, slotIndex) => {
                const piece = army[slotIndex]
                const isFirst = slotIndex === 0
                const isLastFilled = slotIndex === army.length - 1
                const isEmpty = !piece

                return (
                  <div
                    key={`${color}-slot-${slotIndex}`}
                    className={`
                      flex h-9 items-center justify-between gap-2
                      rounded-lg border px-2 text-xs shadow-sm
                      ${
                        isEmpty
                          ? 'border-dashed border-slate-700 bg-slate-900 text-slate-500'
                          : 'border-slate-700 bg-slate-900 text-slate-100'
                      }
                    `}
                  >
                    <div className="min-w-0">
                      {piece ? (
                        <>
                          <div className="truncate font-semibold">
                            {slotIndex + 1}. {getQueueLabel(piece, slotIndex, false)}
                          </div>

                          {slotIndex === 0 && (
                            <div className="text-[9px] uppercase tracking-wide text-amber-300">
                              Next starter
                            </div>
                          )}
                        </>
                      ) : (
                        <div>
                          {slotIndex + 1}. Empty
                        </div>
                      )}
                    </div>

                    {piece && (
                      <div className="flex shrink-0 gap-1">
                        <button
                          type="button"
                          onClick={() => moveUp(color, slotIndex)}
                          disabled={isReady || isFirst}
                          title="Move up"
                          className={`
                            flex h-7 w-7 items-center justify-center rounded-md
                            text-xs font-black shadow
                            ${
                              isReady || isFirst
                                ? 'cursor-not-allowed bg-slate-700 text-slate-500'
                                : 'bg-emerald-500 text-black hover:bg-emerald-400'
                            }
                          `}
                        >
                          ▲
                        </button>

                        <button
                          type="button"
                          onClick={() => moveDown(color, slotIndex)}
                          disabled={isReady || isLastFilled}
                          title="Move down"
                          className={`
                            flex h-7 w-7 items-center justify-center rounded-md
                            text-xs font-black shadow
                            ${
                              isReady || isLastFilled
                                ? 'cursor-not-allowed bg-slate-700 text-slate-500'
                                : 'bg-red-500 text-white hover:bg-red-400'
                            }
                          `}
                        >
                          ▼
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <button
            onClick={() => setReady(true)}
            disabled={isReady || army.length < 8}
            className={`
              rounded-lg p-2 text-sm font-black
              disabled:cursor-not-allowed disabled:opacity-50
              ${
                isReady
                  ? 'bg-slate-700 text-slate-300'
                  : 'bg-green-600 text-white hover:bg-green-500'
              }
            `}
          >
            {isReady ? 'LOCKED' : 'READY'}
          </button>
        </>
      )}
    </div>
  )
}

export default SidePanel