import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(""); setBusy(true);
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) { setError(err.response?.data?.message || "Something went wrong. Check that the API is running."); }
    finally { setBusy(false); }
  };
  return <div className="auth-page">
    <div className="auth-card">
      <div className="auth-brand"><span className="brand-mark"><BriefcaseBusiness size={20}/></span><b>JobTrack</b></div>
      <h1>{isRegister ? "Create your account" : "Welcome back"}</h1>
      <p className="muted">{isRegister ? "Start organizing your job search today." : "Sign in to continue tracking your progress."}</p>
      <form onSubmit={submit} className="form-stack">
        {isRegister && <label>Full name<input name="name" value={form.name} onChange={change} required minLength="2" maxLength="80" placeholder="Your name"/></label>}
        <label>Email address<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
        <label>Password<input name="password" type="password" value={form.password} onChange={change} required minLength="8" placeholder="At least 8 characters"/></label>
        {error && <div className="alert error">{error}</div>}
        <button className="primary-button full" disabled={busy}>{busy ? "Please wait…" : isRegister ? "Create account" : "Sign in"}</button>
      </form>
      <p className="auth-switch">{isRegister ? "Already have an account?" : "New to JobTrack?"} <Link to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create an account"}</Link></p>
    </div>
  </div>;
}
