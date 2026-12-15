/**
 * Re-mounts on every navigation, giving each page a gentle CSS entrance.
 * Starts from partial opacity so the hero remains an immediate LCP candidate,
 * and is disabled for visitors who prefer reduced motion.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-[page-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both] motion-reduce:animate-none">{children}</div>;
}
