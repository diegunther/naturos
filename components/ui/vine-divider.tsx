interface VineDividerProps {
  className?: string
}

export function VineDivider({ className }: VineDividerProps) {
  return (
    <div className={`flex items-center justify-center my-8 ${className}`}>
      <svg
        width="120"
        height="20"
        viewBox="0 0 120 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary/70"
      >
        <path
          d="M0 10 C 10 0, 20 0, 30 10 S 40 20, 50 10 S 60 0, 70 10 S 80 20, 90 10 S 100 0, 110 10, 120 10"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="30" cy="10" r="2" fill="currentColor" />
        <circle cx="70" cy="10" r="2" fill="currentColor" />
        <circle cx="110" cy="10" r="2" fill="currentColor" />
      </svg>
    </div>
  )
}
