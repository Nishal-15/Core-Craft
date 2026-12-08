/** The Core Craft wordmark: display font, accent-red full stop. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display tracking-[-0.02em] ${className}`}>
      Core Craft<span className="text-accent">.</span>
    </span>
  );
}
