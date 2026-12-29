import { useEffect, useState } from "react";
import ItemForm from "../components/ItemForm";
import StatusBadge, { ReportTypeBadge } from "../components/StatusBadge";
import {
  ITEM_STATUSES,
  deleteItem,
  getItemById,
  updateItem,
} from "../services/item.service";

const formatDate = (value, includeTime = false) => {
  if (!value) return "N/A";
  const options = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };
  if (includeTime) {
    options.hour = "2-digit";
    options.minute = "2-digit";
  }
  return new Date(value).toLocaleString("en-IN", options);
};

function ItemDetails({ itemId, onNavigate }) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadItem = async () => {
      setLoading(true);
      setError("");
      setFeedback("");
      try {
        const data = await getItemById(itemId);
        if (active) setItem(data);
      } catch (err) {
        if (active) setError(err.message || "Failed to load item details.");
      } finally {
        if (active) setLoading(false);
      }
    };

    loadItem();
    return () => {
      active = false;
    };
  }, [itemId]);

  const handleStatusChange = async (newStatus) => {
    if (!item || item.status === newStatus) return;

    setUpdatingStatus(true);
    setError("");
    setFeedback("");
    try {
      const updated = await updateItem(item._id, { status: newStatus });
      setItem(updated);
      setFeedback(`Status updated to "${newStatus}".`);
    } catch (err) {
      setError(err.message || "Failed to update status.");
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleEditSubmit = async (payload) => {
    setSavingEdit(true);
    setError("");
    setFeedback("");
    try {
      const updated = await updateItem(item._id, payload);
      setItem(updated);
      setIsEditing(false);
      setFeedback("Item report updated successfully.");
      return true;
    } catch (err) {
      setError(err.message || "Failed to update item report.");
      return false;
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete "${item.itemName}"?`
    );
    if (!confirmed) return;

    setDeleting(true);
    setError("");
    try {
      await deleteItem(item._id);
      onNavigate("/browse");
    } catch (err) {
      setError(err.message || "Failed to delete item report.");
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="page container">
        <div className="loading-state">Loading item details...</div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="page container">
        <div className="alert alert-error" role="alert">
          <span>{error || "Item report not found."}</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onNavigate("/browse")}
        >
          Back to Browse Items
        </button>
      </div>
    );
  }

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <button
            type="button"
            className="back-link"
            onClick={() => onNavigate("/browse")}
          >
            &larr; Back to Browse Items
          </button>
          <h1>{item.itemName}</h1>
          <div className="details-badges">
            <ReportTypeBadge reportType={item.reportType} />
            <StatusBadge status={item.status} />
            <span className="badge badge-neutral">{item.category}</span>
          </div>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsEditing((prev) => !prev)}
            disabled={deleting}
          >
            {isEditing ? "Close Editor" : "Edit Details"}
          </button>
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete Report"}
          </button>
        </div>
      </div>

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

      {isEditing ? (
        <div className="card">
          <ItemForm
            initialData={item}
            onSubmit={handleEditSubmit}
            submitting={savingEdit}
            submitLabel="Save Changes"
            onCancel={() => setIsEditing(false)}
            showStatusField={true}
          />
        </div>
      ) : (
        <div className="details-layout">
          <section className="card details-main">
            <h2>Item Details</h2>
            <p className="details-description">{item.description}</p>

            <dl className="details-grid">
              <div>
                <dt>Report Type</dt>
                <dd>{item.reportType}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{item.category}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{item.location}</dd>
              </div>
              <div>
                <dt>Report Date</dt>
                <dd>{formatDate(item.reportDate)}</dd>
              </div>
              <div>
                <dt>Student Name</dt>
                <dd>{item.studentName}</dd>
              </div>
              <div>
                <dt>Roll Number</dt>
                <dd>{item.rollNumber}</dd>
              </div>
              <div className="full-width">
                <dt>Contact Email</dt>
                <dd>
                  <a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a>
                </dd>
              </div>
              <div>
                <dt>Created At</dt>
                <dd>{formatDate(item.createdAt, true)}</dd>
              </div>
              <div>
                <dt>Last Updated</dt>
                <dd>{formatDate(item.updatedAt, true)}</dd>
              </div>
            </dl>
          </section>

          <aside className="card details-sidebar">
            <h2>Manage Status</h2>
            <p className="sidebar-text">
              Update this report&apos;s status when the item is claimed or
              returned to its owner.
            </p>

            <div className="current-status-box">
              <span>Current Status</span>
              <StatusBadge status={item.status} />
            </div>

            <div className="status-actions">
              {ITEM_STATUSES.map((statusOption) => {
                const isCurrent = item.status === statusOption;
                const buttonClass =
                  statusOption === "Returned"
                    ? "btn-success"
                    : statusOption === "Claimed"
                    ? "btn-warning"
                    : "btn-secondary";

                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={`btn ${isCurrent ? "btn-primary" : buttonClass}`}
                    onClick={() => handleStatusChange(statusOption)}
                    disabled={updatingStatus || isCurrent}
                  >
                    {isCurrent
                      ? `Status: ${statusOption}`
                      : `Mark as ${statusOption}`}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

export default ItemDetails;
