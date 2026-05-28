export default function StatCard({ icon: Icon, title, value, tone = "green" }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        {Icon ? <Icon size={22} /> : null}
      </div>
      <div>
        <h3>{title}</h3>
        <p>{value}</p>
      </div>
    </div>
  );
}
