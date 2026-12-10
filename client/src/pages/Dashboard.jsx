import { useEffect, useState } from "react";
import { BriefcaseBusiness, CalendarDays, CheckCircle2, Clock3, Plus, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

const cards = [
  { key: "total", label: "Total applications", icon: BriefcaseBusiness, color: "blue" },
  { key: "Interview", label: "Interviews", icon: CalendarDays, color: "purple" },
  { key: "Selected", label: "Offers / selected", icon: CheckCircle2, color: "green" },
  { key: "Shortlisted", label: "Shortlisted", icon: Clock3, color: "orange" }
];
export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([api.get("/dashboard/summary"), api.get("/applications")])
      .then(([s, a]) => { setSummary(s.data); setRecent(a.data.applications.slice(0, 5)); })
      .catch(err => setError(err.response?.data?.message || "Unable to load dashboard"));
  }, []);
  if (error) return <div className="page-wrap"><div className="alert error">{error}</div></div>;
  if (!summary) return <div className="screen-center">Loading dashboard…</div>;
  return <div className="page-wrap">
    <div className="page-heading"><div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Here's an overview of your job search activity.</p></div><Link className="primary-button" to="/applications/new"><Plus size={18}/> Add application</Link></div>
    <section className="stats-grid">
      {cards.map(({ key, label, icon: Icon, color }) => <div className="stat-card" key={key}><div className={`stat-icon ${color}`}><Icon size={20}/></div><span>{label}</span><strong>{key === "total" ? summary.total : summary.byStatus[key]}</strong></div>)}
    </section>
    <div className="content-grid">
      <section className="panel">
        <div className="panel-heading"><div><h2>Recent applications</h2><p className="muted">Your latest job application activity</p></div><Link to="/applications" className="text-link">View all <ArrowUpRight size={15}/></Link></div>
        {recent.length === 0 ? <div className="empty-state"><BriefcaseBusiness size={28}/><b>No applications yet</b><span>Add your first application to get started.</span><Link to="/applications/new" className="text-link">Add application</Link></div> :
          <div className="table-wrap"><table><thead><tr><th>Company / Role</th><th>Date applied</th><th>Status</th></tr></thead><tbody>{recent.map(app => <tr key={app._id}><td><b>{app.company}</b><small>{app.role}</small></td><td>{new Date(app.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={app.status}/></td></tr>)}</tbody></table></div>}
      </section>
      <section className="panel status-panel"><div className="panel-heading"><div><h2>Application status</h2><p className="muted">Current pipeline breakdown</p></div></div>
        {Object.entries(summary.byStatus).map(([status, count]) => <div className="status-row" key={status}><div><StatusBadge status={status}/><b>{count}</b></div><div className="progress-track"><div className={`progress-fill ${status.toLowerCase()}`} style={{ width: `${summary.total ? count / summary.total * 100 : 0}%` }}/></div></div>)}
      </section>
    </div>
    <section className="panel interviews-panel"><div className="panel-heading"><div><h2>Upcoming interviews</h2><p className="muted">Your next scheduled interview dates</p></div></div>
      {summary.upcomingInterviews.length ? summary.upcomingInterviews.map(item => <div className="interview-item" key={item._id}><div className="interview-date"><CalendarDays size={18}/></div><div><b>{item.company}</b><span>{item.role}</span></div><strong>{new Date(item.interviewDate).toLocaleDateString()}</strong></div>) : <p className="muted small-pad">No upcoming interviews scheduled. Update an application with an interview date and Interview status.</p>}
    </section>
  </div>;
}
