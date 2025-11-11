import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import './Sidebar.css';

export function Sidebar() {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  const isActive = (path: string) => location.pathname === path;

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Tender Tracker</h2>
        <p className="user-role">{user?.role}</p>
      </div>
      <nav className="sidebar-nav">
        <Link
          to="/dashboard"
          className={isActive('/dashboard') ? 'active' : ''}
        >
          Dashboard
        </Link>
        <Link to="/tenders" className={isActive('/tenders') ? 'active' : ''}>
          Tenders
        </Link>
        {(user?.role === 'admin' || user?.role === 'bid-manager') && (
          <Link
            to="/tenders/new"
            className={isActive('/tenders/new') ? 'active' : ''}
          >
            Create Tender
          </Link>
        )}
      </nav>
    </aside>
  );
}
