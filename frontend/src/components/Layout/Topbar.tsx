import { useAuthStore } from '../../store/authStore';
import './Topbar.css';

export function Topbar() {
  const { user, logout } = useAuthStore();

  return (
    <header className="topbar">
      <div className="topbar-content">
        <h1>Welcome, {user?.firstName} {user?.lastName}</h1>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}
