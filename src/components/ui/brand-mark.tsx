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
      <circle
        cx="50"
        cy="50"
        r="43"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M8 53 Q50 26 92 53"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M12 67 Q50 40 88 67"
        stroke="currentColor"
        strokeWidth="1.5"
      />

      <path
        d="M24 83 Q50 57 76 83"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}