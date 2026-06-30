import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import BottomNav from "./BottomNav";

function Layout({
  children,
  role,
  title,
  activePage,
  setActivePage,
  currentUser,
  offline,
  setOffline,
  onLogout,
  onReset,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar
        role={role}
        activePage={activePage}
        setActivePage={setActivePage}
        onLogout={onLogout}
        open={menuOpen}
        closeMenu={() => setMenuOpen(false)}
      />

      {menuOpen && (
        <button
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main">
        <Topbar
          title={title || activePage}
          role={role}
          currentUser={currentUser}
          offline={offline}
          setOffline={setOffline}
          onReset={onReset}
          onOpenMenu={() => setMenuOpen(true)}
        />

        {children}
      </main>

      <BottomNav
        role={role}
        activePage={activePage}
        setActivePage={setActivePage}
      />
    </div>
  );
}

export default Layout;