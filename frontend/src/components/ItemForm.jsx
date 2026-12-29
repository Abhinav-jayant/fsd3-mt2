import { useState } from "react";
import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
} from "../services/item.service";

const getTodayDate = () => new Date().toISOString().split("T")[0];

const buildInitialValues = (initialData) => ({
  itemName: initialData?.itemName || "",
  description: initialData?.description || "",
  reportType: initialData?.reportType || "Lost",
  category: initialData?.category || "Electronics",
  location: initialData?.location || "",
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split("T")[0]
    : getTodayDate(),
  studentName: initialData?.studentName || "",
  rollNumber: initialData?.rollNumber || "",
  contactEmail: initialData?.contactEmail || "",
  status: initialData?.status || "Open",
});

function ItemForm({
  initialData = null,
  onSubmit,
  submitting = false,
  submitLabel = "Submit Report",
  onCancel = null,
  showStatusField = false,
}) {
  const [formData, setFormData] = useState(() => buildInitialValues(initialData));
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!formData.itemName.trim()) {
      nextErrors.itemName = "Item name is required.";
    }
    if (!formData.description.trim()) {
      nextErrors.description = "Description is required.";
    }
    if (!REPORT_TYPES.includes(formData.reportType)) {
      nextErrors.reportType = "Select Lost or Found.";
    }
    if (!ITEM_CATEGORIES.includes(formData.category)) {
      nextErrors.category = "Select a valid category.";
    }
    if (!formData.location.trim()) {
      nextErrors.location = "Location is required.";
    }
    if (!formData.reportDate) {
      nextErrors.reportDate = "Report date is required.";
    }
    if (!formData.studentName.trim()) {
      nextErrors.studentName = "Student name is required.";
    }
    if (!formData.rollNumber.trim()) {
      nextErrors.rollNumber = "Roll number is required.";
    }
    if (!formData.contactEmail.trim()) {
      nextErrors.contactEmail = "Contact email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail.trim())) {
      nextErrors.contactEmail = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      itemName: formData.itemName.trim(),
      description: formData.description.trim(),
      reportType: formData.reportType,
      category: formData.category,
      location: formData.location.trim(),
      reportDate: formData.reportDate,
      studentName: formData.studentName.trim(),
      rollNumber: formData.rollNumber.trim(),
      contactEmail: formData.contactEmail.trim(),
    };

    if (showStatusField) {
      payload.status = formData.status;
    }

    const succeeded = await onSubmit(payload);
    if (succeeded && !initialData) {
      setFormData(buildInitialValues(null));
      setErrors({});
    }
  };

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      <div className="form-section">
        <h3>Item Information</h3>
        <div className="form-grid">
          <div className="form-field full-width">
            <label htmlFor="itemName">Item Name *</label>
            <input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g., Blue HP Laptop Charger, Student ID Card"
              value={formData.itemName}
              onChange={handleChange}
              maxLength={120}
              className={errors.itemName ? "input-error" : ""}
            />
            {errors.itemName && <span className="field-error">{errors.itemName}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="reportType">Report Type *</label>
            <select
              id="reportType"
              name="reportType"
              value={formData.reportType}
              onChange={handleChange}
              className={errors.reportType ? "input-error" : ""}
            >
              {REPORT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errors.reportType && (
              <span className="field-error">{errors.reportType}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? "input-error" : ""}
            >
              {ITEM_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category && <span className="field-error">{errors.category}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="location">Location *</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g., Central Library 2nd Floor, Canteen"
              value={formData.location}
              onChange={handleChange}
              maxLength={150}
              className={errors.location ? "input-error" : ""}
            />
            {errors.location && <span className="field-error">{errors.location}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="reportDate">Report Date *</label>
            <input
              id="reportDate"
              name="reportDate"
              type="date"
              value={formData.reportDate}
              onChange={handleChange}
              className={errors.reportDate ? "input-error" : ""}
            />
            {errors.reportDate && (
              <span className="field-error">{errors.reportDate}</span>
            )}
          </div>

          {showStatusField && (
            <div className="form-field">
              <label htmlFor="status">Status *</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                {ITEM_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="form-field full-width">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              placeholder="Provide identifying details like color, brand, stickers, or where it was last seen..."
              value={formData.description}
              onChange={handleChange}
              maxLength={1000}
              className={errors.description ? "input-error" : ""}
            />
            {errors.description && (
              <span className="field-error">{errors.description}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3>Student Contact Details</h3>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="studentName">Student Name *</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              placeholder="Your full name"
              value={formData.studentName}
              onChange={handleChange}
              maxLength={100}
              className={errors.studentName ? "input-error" : ""}
            />
            {errors.studentName && (
              <span className="field-error">{errors.studentName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="rollNumber">Roll Number *</label>
            <input
              id="rollNumber"
              name="rollNumber"
              type="text"
              placeholder="e.g., 23CSE104"
              value={formData.rollNumber}
              onChange={handleChange}
              maxLength={40}
              className={errors.rollNumber ? "input-error" : ""}
            />
            {errors.rollNumber && (
              <span className="field-error">{errors.rollNumber}</span>
            )}
          </div>

          <div className="form-field full-width">
            <label htmlFor="contactEmail">Contact Email *</label>
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              placeholder="student@campus.edu"
              value={formData.contactEmail}
              onChange={handleChange}
              className={errors.contactEmail ? "input-error" : ""}
            />
            {errors.contactEmail && (
              <span className="field-error">{errors.contactEmail}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
