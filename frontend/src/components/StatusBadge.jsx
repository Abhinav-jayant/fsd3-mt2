function StatusBadge({ status = "Open" }) {
  const normalized = status.toLowerCase();
  const className =
    normalized === "returned"
      ? "badge status-returned"
      : normalized === "claimed"
      ? "badge status-claimed"
      : "badge status-open";

  return <span className={className}>{status}</span>;
}

export function ReportTypeBadge({ reportType = "Lost" }) {
  const isLost = reportType === "Lost";
  return (
    <span className={`badge ${isLost ? "type-lost" : "type-found"}`}>
      {reportType}
    </span>
  );
}

export default StatusBadge;
