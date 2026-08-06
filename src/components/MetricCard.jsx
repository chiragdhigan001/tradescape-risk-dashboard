function MetricCard({
  title,
  value,
  subtitle,
  variant = "default",
}) {
  return (
    <div className={`metric-card ${variant}`}>
      <p className="metric-title">{title}</p>

      <h3 className="metric-value">{value}</h3>

      {subtitle && (
        <p className="metric-subtitle">{subtitle}</p>
      )}
    </div>
  );
}

export default MetricCard;