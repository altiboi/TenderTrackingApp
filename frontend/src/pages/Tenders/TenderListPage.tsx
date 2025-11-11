import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tendersApi, type Tender } from '../../api/tenders';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';
import { Input } from '../../components/UI/Input';
import { useAuthStore } from '../../store/authStore';
import './TenderListPage.css';

export default function TenderListPage() {
  const user = useAuthStore((state) => state.user);
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  useEffect(() => {
    fetchTenders();
  }, [page, statusFilter]);

  async function fetchTenders() {
    setLoading(true);
    setError('');
    try {
      const response = await tendersApi.getAll({
        page,
        limit: 10,
        status: statusFilter || undefined,
        search: search || undefined,
      });
      if (response.success) {
        setTenders(response.data.items);
        setTotal(response.data.total);
      }
    } catch (err) {
      setError('Failed to load tenders');
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    setPage(1);
    fetchTenders();
  }

  function getStatusBadge(status: string) {
    const statusClasses: Record<string, string> = {
      draft: 'status-draft',
      submitted: 'status-submitted',
      'under-review': 'status-review',
      awarded: 'status-awarded',
      rejected: 'status-rejected',
    };
    return statusClasses[status] || '';
  }

  const canCreateTenders = user?.role === 'admin' || user?.role === 'bid-manager';

  return (
    <div className="tender-list-page">
      <div className="page-header">
        <h1>Tenders</h1>
        {canCreateTenders && (
          <Link to="/tenders/new">
            <Button>Create New Tender</Button>
          </Link>
        )}
      </div>

      <Card>
        <div className="filters">
          <div className="search-box">
            <Input
              placeholder="Search by title or reference..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button onClick={handleSearch}>Search</Button>
          </div>
          <select
            className="status-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="under-review">Under Review</option>
            <option value="awarded">Awarded</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading && <div className="loading">Loading tenders...</div>}
        {error && <div className="error-alert">{error}</div>}

        {!loading && !error && (
          <>
            <table className="tender-table">
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tenders.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="no-data">
                      No tenders found
                    </td>
                  </tr>
                ) : (
                  tenders.map((tender) => (
                    <tr key={tender.id}>
                      <td>{tender.referenceNumber}</td>
                      <td>{tender.title}</td>
                      <td>
                        <span className={`status-badge ${getStatusBadge(tender.status)}`}>
                          {tender.status}
                        </span>
                      </td>
                      <td>{new Date(tender.createdAt).toLocaleDateString()}</td>
                      <td>
                        <Link to={`/tenders/${tender.id}`}>
                          <Button variant="secondary">View</Button>
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>

            <div className="pagination">
              <Button
                variant="secondary"
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="page-info">
                Page {page} (Total: {total} tenders)
              </span>
              <Button
                variant="secondary"
                onClick={() => setPage(page + 1)}
                disabled={page * 10 >= total}
              >
                Next
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
