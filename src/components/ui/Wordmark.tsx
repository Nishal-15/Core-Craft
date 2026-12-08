/** The Core Craft wordmark: Schibsted Grotesk semibold, accent-red full stop. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.03em] ${className}`}>
      Core Craft<span className="text-accent">.</span>
    </span>
  );
}
