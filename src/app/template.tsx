/**
 * Soft fade between routes (home ↔ case studies). Templates re-mount on
 * navigation, so the CSS animation replays without needing JS.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="route-fade">{children}</div>;
}
