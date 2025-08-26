import clsx from "clsx";

// Site-wide animated aurora background using CSS-only gradients.
// Lightweight and performant. Honors prefers-reduced-motion via CSS.
export function AuroraBG({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={clsx(
        "pointer-events-none fixed inset-0 -z-20 overflow-hidden",
        "[mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]",
        className
      )}
    >
      <div className="aurora-container">
        <div className="aurora-blob aurora-1" />
        <div className="aurora-blob aurora-2" />
        <div className="aurora-blob aurora-3" />
      </div>
    </div>
  );
}
