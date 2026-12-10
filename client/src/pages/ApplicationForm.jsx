import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

const initial = { company: "", role: "", status: "Applied", location: "", jobType: "Internship", jobUrl: "", appliedDate: new Date().toISOString().slice(0,10), interviewDate: "", notes: "" };
export default function ApplicationForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!editing) return;
    api.get(`/applications/${id}`).then(({ data }) => {
      const a = data.application;
      setForm({ ...initial, ...a, appliedDate: a.appliedDate?.slice(0,10) || "", interviewDate: a.interviewDate?.slice(0,10) || "" });
    }).catch(err => setError(err.response?.data?.message || "Unable to load application"));
  }, [id, editing]);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setBusy(true); setError("");
    const payload = { ...form, interviewDate: form.interviewDate || null };
    try {
      if (editing) await api.put(`/applications/${id}`, payload);
      else await api.post("/applications", payload);
      navigate("/applications");
    } catch (err) { setError(err.response?.data?.message || "Unable to save application"); }
    finally { setBusy(false); }
  };
  return <div className="page-wrap narrow-page">
    <div className="page-heading"><div><p className="eyebrow">APPLICATION DETAILS</p><h1>{editing ? "Edit application" : "Add application"}</h1><p className="muted">Enter the details of this opportunity.</p></div></div>
    <form className="panel form-panel" onSubmit={submit}>
      <div className="form-grid">
        <label>Company name *<input name="company" value={form.company} onChange={change} required maxLength="100" placeholder="e.g. Frigga Cloud"/></label>
        <label>Job role *<input name="role" value={form.role} onChange={change} required maxLength="100" placeholder="e.g. Software Developer Intern"/></label>
        <label>Status<select name="status" value={form.status} onChange={change}>{["Applied","Shortlisted","Interview","Rejected","Selected"].map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Job type<select name="jobType" value={form.jobType} onChange={change}>{["Internship","Full-time","Part-time","Contract","Other"].map(s => <option key={s}>{s}</option>)}</select></label>
        <label>Location<input name="location" value={form.location} onChange={change} placeholder="e.g. Remote / Hyderabad"/></label>
        <label>Date applied<input type="date" name="appliedDate" value={form.appliedDate} onChange={change}/></label>
        <label>Interview date<input type="date" name="interviewDate" value={form.interviewDate || ""} onChange={change}/></label>
        <label>Job posting URL<input type="url" name="jobUrl" value={form.jobUrl} onChange={change} placeholder="https://…"/></label>
      </div>
      <label>Notes<textarea name="notes" rows="4" maxLength="2000" value={form.notes} onChange={change} placeholder="Recruiter details, preparation notes, next steps…"/></label>
      {error && <div className="alert error">{error}</div>}
      <div className="form-actions"><Link className="secondary-button" to="/applications">Cancel</Link><button className="primary-button" disabled={busy}>{busy ? "Saving…" : editing ? "Save changes" : "Create application"}</button></div>
    </form>
  </div>;
}
