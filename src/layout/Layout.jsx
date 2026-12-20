import { NavLink, Outlet } from "react-router-dom";
import { team } from "../team.js";
import "./Layout.css";

export default function Layout() {
  return (
    <div className="shell">
      <aside className="sidebar">
        <h1 className="brand">Admin panel</h1>
        <nav>
          <NavLink to="/" end>Bosh sahifa</NavLink>
          {team.map((m) => (
            <NavLink key={m.path} to={m.path}>{m.name}</NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
