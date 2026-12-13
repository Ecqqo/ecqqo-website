const marks = {
  watch: [
    <>
      <path d="M4 25 8 7l12 2 7 5-4 13-9-2-7 5 1-5Z" fill="#fff" />
      <path d="m9 14 3-10 15 3-2 11-6-1-6 5 1-6Z" fill="var(--stroke)" />
      <path d="M18 9 17 12m-1 2h.1M4 3l2 2m-4 3 2 1m24 14 2 2" />
    </>,
    <>
      <path fill="#181511" d="m5 9 19-4 4 21-20 3Z" />
      <path fill="white" d="m7 4 15-1 4 6-1 16-20 1Z" />
      <path d="m21 4-1 6 5-1m-14 6 10-1m-10 5 8-1" />
      <path d="m11 9 5-1" stroke="var(--stroke)" strokeWidth="3" />
    </>,
    <>
      <path d="M4 17a12 12 0 0 0 24-1 12 12 0 1 0-24 1Z" fill="white" />
      <path d="M16 8v9l6 2M11 2 6 4M22 2l5 3" />
      <path d="M4 17a12 12 0 0 0 19 9" strokeWidth="3" />
      <path d="M21 24l2 4 7-9" stroke="var(--stroke)" strokeWidth="3" />
    </>,
  ],
  work: [
    <>
      <path d="m4 8 22-2 2 19L6 28Z" fill="#181511" />
      <path d="m6 6 21 1-2 20-22-2Z" fill="white" />
      <path d="m5 12 21 1 1-6L6 6Z" fill="var(--stroke)" />
      <path d="m11 4-1 5m12-5-1 5m-10 9 3 3 6-5" />
    </>,
    <>
      <path fill="white" d="M3 12 25 6l4 16-22 5Z" />
      <path d="m3 12 14 6 8-12m-18 21 6-10m16 5-9-6" />
      <path fill="var(--stroke)" d="m16 16 5-1 1 5-6 1Z" />
    </>,
    <>
      <path fill="white" d="M4 22q6-4 6-11c0-10 16-8 15 2q-1 8 2 11Z" />
      <path d="M12 23q3 10 7 1m0-19 1-3M5 6 2 9m26-1 2 4" />
      <path d="M13 14c1-5 3-6 5-6" stroke="var(--stroke)" strokeWidth="3" />
    </>,
    <>
      <path fill="white" d="m2 21 3-12 18-1-3 16-12-3Z" />
      <path d="m3 20 8-6 4 4 4-4 2 3M10 11v1" />
      <path fill="var(--stroke)" d="M16 18q0-4 4-4h6q4 0 4 4v6q0 3-4 3h-6l-4 3Z" />
      <path d="M20 21v1m3-4v6m3-4v2" />
    </>,
  ],
};
export function Mark({ group, index }: { group: keyof typeof marks; index: number }) {
  return (
    <svg
      aria-hidden="true"
      className="mark"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {marks[group][index]}
    </svg>
  );
}
