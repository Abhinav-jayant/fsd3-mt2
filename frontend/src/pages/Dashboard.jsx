import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboard.service";
import { deleteItem, getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({
    totalReports: 0,
    lostItems: 0,
    foundItems: 0,
    openReports: 0,
    claimedItems: 0,
    returnedItems: 0,
  });
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      setError("");
      try {
        const [statsData, itemsData] = await Promise.all([
          getDashboardStats(),
          getItems(),
        ]);
        if (!active) return;
        setStats(statsData);
        setRecentItems(Array.isArray(itemsData) ? itemsData.slice(0, 6) : []);
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load dashboard data.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadDashboard();
    return () => {
      active = false;
    };
  }, [refreshTick]);

  const handleRetry = () => {
    setLoading(true);
    setRefreshTick((prev) => prev + 1);
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeletingId(item._id);
    setError("");
    try {
      await deleteItem(item._id);
      setLoading(true);
      setRefreshTick((prev) => prev + 1);
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
    } finally {
      setDeletingId(null);
    }
  };

  const statCards = [
    {
      label: "Total Reports",
      value: stats.totalReports,
      hint: "All submitted reports",
      accent: "stat-total",
    },
    {
      label: "Lost Items",
      value: stats.lostItems,
      hint: "Reported missing",
      accent: "stat-lost",
    },
    {
      label: "Found Items",
      value: stats.foundItems,
      hint: "Waiting for owners",
      accent: "stat-found",
    },
    {
      label: "Open Reports",
      value: stats.openReports,
      hint: "Currently unresolved",
      accent: "stat-open",
    },
    {
      label: "Returned Items",
      value: stats.returnedItems,
      hint: "Successfully reunited",
      accent: "stat-returned",
    },
  ];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-inner">
          <p className="hero-eyebrow">Campus Lost &amp; Found Portal</p>
          <h1>
            Lost Something? <span>Find It Here.</span>
          </h1>
          <p className="hero-subtitle">
            Report lost or found belongings on campus, browse active listings,
            and track every item until it returns safely to its owner.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate("/report")}
            >
              Report an Item
            </button>
            <button
              type="button"
              className="btn btn-hero-secondary"
              onClick={() => onNavigate("/browse")}
            >
              Browse All Items
            </button>
          </div>
        </div>
      </section>

      <div className="container">
        {error && (
          <div className="alert alert-error" role="alert">
            <span>{error}</span>
            <button type="button" className="btn btn-sm btn-secondary" onClick={handleRetry}>
              Retry
            </button>
          </div>
        )}

        <section className="section">
          <div className="section-header">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Live summary of campus lost and found item reports.</p>
            </div>
            {stats.claimedItems > 0 && (
              <span className="pill-note">
                Claimed (pending return): {stats.claimedItems}
              </span>
            )}
          </div>

          <div className="stats-grid">
            {statCards.map((card) => (
              <div className={`stat-card ${card.accent}`} key={card.label}>
                <span className="stat-label">{card.label}</span>
                <strong className="stat-value">
                  {loading ? "—" : card.value}
                </strong>
                <small className="stat-hint">{card.hint}</small>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>Recently Reported Items</h2>
              <p>Latest submissions from students across campus.</p>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate("/browse")}
            >
              View All Reports
            </button>
          </div>

          {loading ? (
            <div className="loading-state">Loading recent reports...</div>
          ) : (
            <ItemList
              items={recentItems}
              onViewItem={(id) => onNavigate(`/items/${id}`)}
              onDeleteItem={handleDelete}
              deletingId={deletingId}
              emptyTitle="No reports submitted yet"
              emptyMessage="Be the first to report a lost or found item on campus."
            />
          )}
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
