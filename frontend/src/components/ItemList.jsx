import StatusBadge, { ReportTypeBadge } from "./StatusBadge";

const formatDate = (value) => {
  if (!value) return "N/A";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

function ItemList({
  items,
  onViewItem,
  onDeleteItem,
  deletingId = null,
  emptyTitle = "No item reports found",
  emptyMessage = "Try adjusting your search or filters, or submit a new report.",
}) {
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        <h3>{emptyTitle}</h3>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="items-grid">
      {items.map((item) => (
        <article className="item-card" key={item._id}>
          <div className="item-card-badges">
            <ReportTypeBadge reportType={item.reportType} />
            <StatusBadge status={item.status} />
          </div>

          <h3 className="item-card-title">{item.itemName}</h3>
          <p className="item-card-desc">{item.description}</p>

          <dl className="item-card-meta">
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{item.location}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{formatDate(item.reportDate)}</dd>
            </div>
            <div>
              <dt>Reported By</dt>
              <dd>
                {item.studentName} ({item.rollNumber})
              </dd>
            </div>
          </dl>

          <div className="item-card-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onViewItem(item._id)}
            >
              View Details
            </button>
            {onDeleteItem && (
              <button
                type="button"
                className="btn btn-danger-outline btn-sm"
                onClick={() => onDeleteItem(item)}
                disabled={deletingId === item._id}
              >
                {deletingId === item._id ? "Deleting..." : "Delete"}
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
