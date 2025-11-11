import { useAuthStore } from '../../store/authStore';
import { Card } from '../../components/UI/Card';
import './DashboardPage.css';

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      <div className="dashboard-grid">
        <Card title="Welcome">
          <p>Hello, <strong>{user?.email}</strong>!</p>
          <p>Role: <strong className="role-badge">{user?.role}</strong></p>
          <p className="org-id">Organization ID: {user?.organizationId}</p>
        </Card>
        <Card title="Quick Stats">
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Your Role:</span>
              <span className="stat-value">{user?.role}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Access Level:</span>
              <span className="stat-value">
                {user?.role === 'admin'
                  ? 'Full Access'
                  : user?.role === 'bid-manager'
                  ? 'Create & Edit'
                  : 'View Only'}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
