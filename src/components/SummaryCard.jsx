export default function SummaryCard({ label, value }) {
  return (
    <article className="summary-card" aria-label={`${label}: ${value}`}>
      <p className="summary-card__value">{value}</p>
      <h2 className="summary-card__label">{label}</h2>
    </article>
  );
}
