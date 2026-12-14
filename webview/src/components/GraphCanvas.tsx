export function GraphCanvas() {
  return (
    <section className="grid place-content-center text-center gap-3 px-4">
      <svg
        width="92"
        height="72"
        viewBox="0 0 92 72"
        className="mx-auto"
        aria-hidden="true"
        stroke="currentColor"
        fill="none"
        strokeWidth="2"
      >
        <path d="M24 36 46 14 68 36 46 58Z M24 36H68" />
        {[
          [16, 36],
          [46, 10],
          [76, 36],
          [46, 62],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="8" />
        ))}
      </svg>
      <h2 className="text-lg font-semibold">Dependency graph</h2>
      <p>Analysis is unavailable in this build.</p>
    </section>
  );
}
