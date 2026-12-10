export default function StatusBadge({ status }) {
  const cls = (status || "Applied").toLowerCase();
  return <span className={`status-badge ${cls}`}>{status}</span>;
}
