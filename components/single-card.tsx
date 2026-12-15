// One card in the middle of the page (sign-in, no access, not found, gallery
// down), with the brand mark's planes as a soft echo behind it.
export function SingleCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="single">
      <div className="planes" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={`signin card ${className}`.trim()}>{children}</div>
    </div>
  );
}
