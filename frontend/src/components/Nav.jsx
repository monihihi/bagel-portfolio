import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Logo } from "./Logo";

const ITEMS = [
  ["about", "/about"],
  ["blog", "/blog"],
  ["photos", "/photos"],
];

const Clock = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const day = now.toLocaleDateString("en-US", { weekday: "short" });
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  return <span data-testid="nav-clock">{day} {time}</span>;
};

export const Nav = () => (
  <header className="fixed top-0 inset-x-0 z-50 h-10 bg-white/70 backdrop-blur-xl border-b border-black/10 flex items-center px-3 sm:px-5 text-[13px]">
    <Link to="/" data-testid="nav-brand" className="flex items-center gap-2 mr-3 sm:mr-5 group">
      <Logo className="w-6 h-6 transition-transform duration-500 group-hover:rotate-[200deg]" />
      <span className="font-bold tracking-tight">manasa</span>
    </Link>
    <nav className="flex items-center gap-0.5">
      {ITEMS.map(([label, to]) => (
        <NavLink
          key={to}
          to={to}
          data-testid={`nav-link-${label}`}
          className={({ isActive }) =>
            `px-2.5 py-1 rounded-md tracking-tight transition-colors duration-200 ${isActive ? "bg-[#1f5bff] text-white" : "hover:bg-black/5"}`
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
    <div className="ml-auto hidden sm:flex items-center gap-4 font-medium tracking-tight">
      <span className="font-mono text-[11px] uppercase">bagel.os</span>
      <span>100%</span>
      <Clock />
    </div>
  </header>
);
