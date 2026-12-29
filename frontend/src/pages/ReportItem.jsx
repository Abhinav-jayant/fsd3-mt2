import { useState } from "react";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

function ReportItem({ onNavigate }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdItem, setCreatedItem] = useState(null);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setError("");
    setCreatedItem(null);

    try {
      const savedItem = await createItem(payload);
      setCreatedItem(savedItem);
      return true;
    } catch (err) {
      setError(err.message || "Could not submit item report. Please try again.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page container">
      <div className="page-header">
        <div>
          <p className="page-eyebrow">Module 1</p>
          <h1>Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Submit complete item details below. Every new report starts with status{" "}
            <strong>Open</strong>.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => onNavigate("/browse")}
        >
          Back to Browse Items
        </button>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <span>{error}</span>
        </div>
      )}

      {createdItem && (
        <div className="alert alert-success" role="status">
          <div>
            <strong>Report submitted successfully!</strong>{" "}
            <span>
              &ldquo;{createdItem.itemName}&rdquo; is now listed with status{" "}
              <strong>{createdItem.status}</strong>.
            </span>
          </div>
          <div className="alert-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onNavigate(`/items/${createdItem._id}`)}
            >
              View Report
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onNavigate("/browse")}
            >
              Browse All
            </button>
          </div>
        </div>
      )}

      <div className="card">
        <ItemForm
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Submit Report"
        />
      </div>
    </div>
  );
}

export default ReportItem;
