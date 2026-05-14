export function EcgLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 80" className={className} preserveAspectRatio="none">
      <path
        d="M0,40 L120,40 L140,40 L155,20 L170,60 L185,10 L200,70 L215,40 L350,40 L365,25 L380,55 L395,15 L410,40 L600,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-ecg"
      />
    </svg>
  );
}
