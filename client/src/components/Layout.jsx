import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, LayoutDashboard, LogOut, PlusCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const signOut = () => { logout(); navigate("/login"); };
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">J</span><span>JobTrack</span></div>
      <div className="side-label">WORKSPACE</div>
      <nav>
        <NavLink to="/" end><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/applications"><BriefcaseBusiness size={18}/> Applications</NavLink>
        <NavLink to="/applications/new"><PlusCircle size={18}/> Add application</NavLink>
      </nav>
      <div className="sidebar-bottom">
        <div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div>
        <div className="user-meta"><strong>{user?.name}</strong><span>{user?.email}</span></div>
        <button className="icon-button" title="Log out" onClick={signOut}><LogOut size={18}/></button>
      </div>
    </aside>
    <main className="main-area"><Outlet/></main>
  </div>;
}
