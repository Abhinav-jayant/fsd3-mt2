import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
  deleteItem,
  getItems,
} from "../services/item.service";

function BrowseItems({ onNavigate }) {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [reportType, setReportType] = useState("All");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 250);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;

    const loadItems = async () => {
      setLoading(true);
      setError("");
      try {
        const data = await getItems({
          search: debouncedSearch,
          reportType,
          category,
          status,
        });
        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Failed to load item reports.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    loadItems();
    return () => {
      active = false;
    };
  }, [debouncedSearch, reportType, category, status]);

  const handleResetFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setReportType("All");
    setCategory("All");
    setStatus("All");
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the report for "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeletingId(item._id);
    setError("");
    setFeedback("");
    try {
      await deleteItem(item._id);
      setItems((prev) => prev.filter((entry) => entry._id !== item._id));
      setFeedback(`Deleted report for "${item.itemName}".`);
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
    } finally {
      setDeletingId(null);
    }
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    reportType !== "All" ||
    category !== "All" ||
    status !== "All";

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 2</p>
          <h1>Browse Item Reports</h1>
          <p className="page-subtitle">
            Search by item name or filter reports by type, category, and status.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate("/report")}
        >
          + Report New Item
        </button>
      </div>

      <section className="filter-bar card" aria-label="Search and filter items">
        <div className="filter-field filter-search">
          <label htmlFor="search-items">Search by Item Name</label>
          <input
            id="search-items"
            type="search"
            placeholder="Search items (e.g., laptop, ID card, keys)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-field">
          <label htmlFor="filter-type">Report Type</label>
          <select
            id="filter-type"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="All">All Types</option>
            {REPORT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {ITEM_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-field">
          <label htmlFor="filter-status">Status</label>
          <select
            id="filter-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            {ITEM_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="filter-reset">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleResetFilters}
            >
              Reset
            </button>
          </div>
        )}
      </section>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status">
          <span>{feedback}</span>
        </div>
      )}

      <div className="results-summary">
        {loading
          ? "Loading item reports..."
          : `Showing ${items.length} ${items.length === 1 ? "report" : "reports"}`}
      </div>

      {loading ? (
        <div className="loading-state">Fetching items from server...</div>
      ) : (
        <ItemList
          items={items}
          onViewItem={(id) => onNavigate(`/items/${id}`)}
          onDeleteItem={handleDelete}
          deletingId={deletingId}
          emptyTitle={
            hasActiveFilters ? "No matching reports found" : "No items reported yet"
          }
          emptyMessage={
            hasActiveFilters
              ? "Try clearing or changing your search and filter selections."
              : "Submit a new lost or found report to get started."
          }
        />
      )}
    </div>
  );
}

export default BrowseItems;
