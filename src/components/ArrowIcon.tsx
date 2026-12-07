interface ArrowIconProps {
  direction: 'left' | 'right'
  className?: string
}

export function ArrowIcon({ direction, className = 'h-5 w-5' }: ArrowIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {direction === 'right' ? (
        <path d="M4 12h16m-6-6 6 6-6 6" />
      ) : (
        <path d="M20 12H4m6-6-6 6 6 6" />
      )}
    </svg>
  )
}
