export function Brand() {
  return (
    <div className="flex items-baseline gap-2">
      <span className="wordmark text-base font-semibold text-ink" role="img" aria-label="Pauta">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M74.9 24.94A26.5 20 -20 1 1 25.1 43.06A26.5 20 -20 1 1 74.9 24.94ZM61.82 24.77A15 7 -38 1 1 38.18 43.23A15 7 -38 1 1 61.82 24.77Z"
          />
          <path d="M29.2 38V83" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
        </svg>
        auta
      </span>
      <span className="text-xs font-medium tracking-wide text-muted uppercase">Admin</span>
    </div>
  )
}
