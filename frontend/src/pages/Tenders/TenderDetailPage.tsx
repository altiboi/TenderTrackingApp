import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tendersApi, type Tender } from '../../api/tenders';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { useAuthStore } from '../../store/authStore';
import './TenderDetailPage.css';

export default function TenderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [tender, setTender] = useState<Tender | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchTender();
    }
  }, [id]);

  async function fetchTender() {
    setLoading(true);
    setError('');
    try {
      const response = await tendersApi.getById(id!);
      if (response.success) {
        setTender(response.data);
      }
    } catch (err) {
      setError('Failed to load tender details');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return <div className="tender-detail-page loading">Loading...</div>;
  }

  if (error || !tender) {
    return (
      <div className="tender-detail-page">
        <Card>
          <div className="error-alert">{error || 'Tender not found'}</div>
          <Button onClick={() => navigate('/tenders')}>Back to List</Button>
        </Card>
      </div>
    );
  }

  const canEdit = user?.role === 'admin' || user?.role === 'bid-manager';

  return (
    <div className="tender-detail-page">
      <div className="page-header">
        <h1>Tender Details</h1>
        <div className="header-actions">
          {canEdit && (
            <Button onClick={() => navigate(`/tenders/${id}/edit`)}>
              Edit
            </Button>
          )}
          <Button variant="secondary" onClick={() => navigate('/tenders')}>
            Back to List
          </Button>
        </div>
      </div>

      <div className="detail-grid">
        <Card title="Basic Information">
          <div className="detail-row">
            <span className="detail-label">Reference Number:</span>
            <span className="detail-value">{tender.referenceNumber}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Title:</span>
            <span className="detail-value">{tender.title}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status:</span>
            <span className={`status-badge status-${tender.status}`}>
              {tender.status}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Description:</span>
            <p className="detail-description">{tender.description}</p>
          </div>
        </Card>

        <Card title="Metadata">
          <div className="detail-row">
            <span className="detail-label">Created At:</span>
            <span className="detail-value">
              {new Date(tender.createdAt).toLocaleString()}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Updated At:</span>
            <span className="detail-value">
              {new Date(tender.updatedAt).toLocaleString()}
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Created By:</span>
            <span className="detail-value">{tender.createdBy}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Organization ID:</span>
            <span className="detail-value">{tender.organizationId}</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
