/** The leading edge is drawn from the same curve that clips the incoming section. */
export default function Wave({ returning = false }: { returning?: boolean }) {
  if (returning) {
    return (
      <svg className="apex-only ax-return" aria-hidden="true" viewBox="0 0 1200 200" preserveAspectRatio="none">
        <path fill="currentColor" />
        <path fill="none" stroke="var(--gold)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  }
  return (
    <svg className="ax-wave" aria-hidden="true" fill="none">
      <path stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}
