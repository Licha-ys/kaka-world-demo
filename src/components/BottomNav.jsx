import { Camera, ClipboardList, Home } from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

const navItems = [
  { to: "/", label: "首页", icon: Home, matches: ["/", "/character", "/pet-shop"] },
  { to: "/scan", label: "拍照", icon: Camera, matches: ["/scan", "/analyzing", "/result", "/success"] },
  { to: "/log", label: "记录", icon: ClipboardList },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="bottom-nav" aria-label="底部导航">
      {navItems.map(({ to, label, icon: Icon, matches }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) =>
            `bottom-nav__item ${isActive || matches?.includes(location.pathname) ? "is-active" : ""}`
          }
        >
          <Icon size={20} strokeWidth={2.4} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
