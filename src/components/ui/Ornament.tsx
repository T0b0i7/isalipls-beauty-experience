export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 1.8c.55 4.9 1.9 7.7 4.1 9.1 1.35.85 3.4 1.15 6.1 1.1-4.9.55-7.7 1.9-9.1 4.1-.85 1.35-1.15 3.4-1.1 6.1-.55-4.9-1.9-7.7-4.1-9.1-1.35-.85-3.4-1.15-6.1-1.1 4.9-.55 7.7-1.9 9.1-4.1.85-1.35 1.15-3.4 1.1-6.1Z"
        stroke="currentColor"
        strokeWidth="0.9"
        fill="currentColor"
        fillOpacity="0.35"
      />
    </svg>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`flex items-center gap-3 text-gold-500 ${className}`}
    >
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-400/80" />
      <Star className="h-3 w-3" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-400/80" />
    </span>
  );
}

export function Monogram({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`inline-flex items-center gap-2 text-[0.8rem] uppercase tracking-[0.4em] text-gold-ink ${className}`}
    >
      <span className="h-px w-6 bg-gold-400/70" />
      Isa
      <span className="h-px w-6 bg-gold-400/70" />
    </span>
  );
}
