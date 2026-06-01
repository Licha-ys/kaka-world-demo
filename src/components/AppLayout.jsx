import BottomNav from "./BottomNav.jsx";

export default function AppLayout({ tone, children }) {
  return (
    <main className="app-shell">
      <div className={`phone-frame tone-${tone}`}>
        <div className="page-scroll">{children}</div>
        <BottomNav />
      </div>
    </main>
  );
}
