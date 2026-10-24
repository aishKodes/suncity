export function SunMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="12" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="7" stroke="currentColor" strokeWidth=".6" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={i}
          d="M32 3v11"
          stroke="currentColor"
          strokeWidth={i % 2 ? ".7" : "1.2"}
          transform={`rotate(${i * 22.5} 32 32)`}
        />
      ))}
    </svg>
  );
}

export function BrandMark() {
  return (
    <span className="brand-mark">
      <SunMark />
      <span className="brand-mark__type">
        <small>HOTEL THE</small> <strong>SUNCITY</strong>{" "}
        <span>BHUBANESWAR</span>
      </span>
    </span>
  );
}
