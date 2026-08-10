function UnreadBadge({ count }) {
  if (!count || count < 1) {
    return null
  }

  const displayCount = count > 99 ? '99+' : count

  return (
    <span
      className="inline-flex min-w-5 items-center justify-center rounded-full bg-amber-500 px-1.5 py-0.5 text-xs font-bold leading-none text-slate-950"
      aria-label={`${count} unread message${count === 1 ? '' : 's'}`}
    >
      {displayCount}
    </span>
  )
}

export default UnreadBadge