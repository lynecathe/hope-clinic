export default function SectionCard({ title, action, children, className = "" }) {
  return (
    <section className={`section-card ${className}`}>
      {(title || action) && <div className="section-card__head"><h3>{title}</h3>{action}</div>}
      {children}
    </section>
  );
}
