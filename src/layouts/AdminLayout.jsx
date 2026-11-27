import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';
import './AdminLayout.css';

export default function AdminLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Close the mobile drawer after navigating.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="admin-layout">
      <a href="#main" className="skip-link">Skip to content</a>
      <Sidebar open={open} />
      {open && <div className="admin-layout__backdrop" onClick={() => setOpen(false)} />}
      <div className="admin-layout__content">
        <header className="admin-topbar">
          <button type="button" className="admin-topbar__menu" onClick={() => setOpen(true)} aria-label="Open menu">
            ☰
          </button>
          <span>Admin</span>
        </header>
        <main id="main" tabIndex={-1} className="admin-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
