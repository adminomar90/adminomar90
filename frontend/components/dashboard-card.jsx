export default function DashboardCard({ title, value, trend }) {
  return (
    <article className="card">
      <p className="muted">{title}</p>
      <h3>{value}</h3>
      <span className="chip">{trend}</span>
    </article>
  );
}
