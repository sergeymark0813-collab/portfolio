/**
 * Slow-drifting gradient blobs + dotted grid.
 *
 * Perf: these used to be solid circles behind `filter: blur(90px)`, which
 * forces the compositor to keep a huge blurred texture per blob and re-blur
 * it whenever anything above re-composites. A radial-gradient is soft by
 * definition, so we get the identical look with zero filter cost — and the
 * drift stays a pure `transform` animation.
 */
export default function Blobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* base wash */}
      <div className="absolute inset-0 bg-ink" />

      {/* dotted grid, fading out toward the bottom */}
      <div className="bg-grid mask-fade-b absolute inset-0 opacity-70" />

      {/* blue blob — top left */}
      <div
        className="animate-blob absolute -top-56 -left-40 h-[44rem] w-[44rem] rounded-full
                   bg-[radial-gradient(circle_closest-side,rgba(59,130,246,0.28),transparent_100%)]"
      />

      {/* purple blob — right */}
      <div
        className="animate-blob absolute top-[20%] -right-48 h-[48rem] w-[48rem] rounded-full
                   bg-[radial-gradient(circle_closest-side,rgba(139,92,246,0.26),transparent_100%)]"
        style={{ animationDelay: '-7s' }}
      />

      {/* indigo blob — bottom, desktop only */}
      <div
        className="animate-blob absolute bottom-[-20rem] left-1/4 hidden h-[42rem] w-[42rem]
                   rounded-full lg:block
                   bg-[radial-gradient(circle_closest-side,rgba(99,102,241,0.22),transparent_100%)]"
        style={{ animationDelay: '-14s' }}
      />

      {/* vignette so text always keeps contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_40%,rgba(9,9,11,0.85)_100%)]" />
    </div>
  );
}
