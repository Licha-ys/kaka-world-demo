import { ClipboardList, Home, Smile } from "lucide-react";
import { NavLink } from "react-router-dom";

const navItems = [
  { to: "/", label: "首页", icon: Home },
  { to: "/log", label: "记录", icon: ClipboardList },
  { to: "/character", label: "宠物", icon: Smile },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="底部导航">
      {navItems.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} className="bottom-nav__item">
          <Icon size={20} strokeWidth={2.4} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
