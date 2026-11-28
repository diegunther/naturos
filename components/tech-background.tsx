export function TechBackground({ className }: { className?: string }) {
  return (
    <div className={`${className} pointer-events-none`}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <circle cx="10%" cy="20%" r="50" fill="currentColor" fillOpacity="0.05" />
        <circle cx="90%" cy="60%" r="100" fill="currentColor" fillOpacity="0.05" />
        <circle cx="50%" cy="80%" r="75" fill="currentColor" fillOpacity="0.05" />
      </svg>
    </div>
  )
}
