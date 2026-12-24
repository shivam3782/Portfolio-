export function Arrow({ angle = 0 }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path transform={`rotate(${angle} 12 12)`} d="M4 20 20 4M5 4h15v15" />
    </svg>
  );
}
export function Mark() {
  return (
    <svg
      width="42"
      height="42"
      viewBox="-24 -24 48 48"
      fill="currentColor"
      aria-hidden="true"
    >
      {Array.from({ length: 12 }, (_, n) => (
        <path
          key={n}
          d="M-2.2-5  -3.5-22  3.5-22  2.2-5Z"
          transform={`rotate(${n * 30})`}
        />
      ))}
    </svg>
  );
}
