import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";
import StatusBadge from "../components/StatusBadge";

const statuses = ["Applied", "Shortlisted", "Interview", "Rejected", "Selected"];
export default function Applications() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const load = async () => {
    try { const { data } = await api.get("/applications", { params: { search, status } }); setItems(data.applications); setError(""); }
    catch (err) { setError(err.response?.data?.message || "Could not load applications"); }
  };
  useEffect(() => { const timer = setTimeout(load, 250); return () => clearTimeout(timer); }, [search, status]);
  const remove = async id => {
    if (!window.confirm("Delete this application? This cannot be undone.")) return;
    try { await api.delete(`/applications/${id}`); load(); }
    catch (err) { setError(err.response?.data?.message || "Delete failed"); }
  };
  return <div className="page-wrap">
    <div className="page-heading"><div><p className="eyebrow">YOUR JOB SEARCH</p><h1>Applications</h1><p className="muted">Keep every opportunity organized in one place.</p></div><Link className="primary-button" to="/applications/new"><Plus size={18}/> Add application</Link></div>
    <div className="toolbar"><div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search company, role or location…"/></div><select value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{statuses.map(s => <option key={s}>{s}</option>)}</select></div>
    {error && <div className="alert error">{error}</div>}
    <section className="panel">
      {items.length === 0 ? <div className="empty-state"><b>No matching applications</b><span>Try changing your search or add a new application.</span></div> :
      <div className="table-wrap"><table><thead><tr><th>Company / Role</th><th>Location</th><th>Applied</th><th>Status</th><th>Interview</th><th>Actions</th></tr></thead><tbody>
        {items.map(app => <tr key={app._id}><td><b>{app.company}</b><small>{app.role} · {app.jobType}</small></td><td>{app.location || "—"}</td><td>{new Date(app.appliedDate).toLocaleDateString()}</td><td><StatusBadge status={app.status}/></td><td>{app.interviewDate ? new Date(app.interviewDate).toLocaleDateString() : "—"}</td><td><div className="actions"><Link className="icon-button" title="Edit" to={`/applications/${app._id}/edit`}><Pencil size={16}/></Link><button className="icon-button danger-text" title="Delete" onClick={() => remove(app._id)}><Trash2 size={16}/></button></div></td></tr>)}
      </tbody></table></div>}
    </section>
    <p className="muted result-count">{items.length} application{items.length === 1 ? "" : "s"} found</p>
  </div>;
}
