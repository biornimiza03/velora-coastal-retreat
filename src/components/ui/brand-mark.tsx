type BrandMarkProps = {
  className?: string;
};

export function BrandMark({
  className = "",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="50" cy="50" r="42" />

        <path d="M8.1 53 Q50 26 91.9 53" />

        <path d="M11.6 67 Q50 40 88.4 67" />

        <path d="M21.7 81 Q50 57 78.3 81" />
      </g>
    </svg>
  );
}