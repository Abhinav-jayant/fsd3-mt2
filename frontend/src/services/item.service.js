const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function handleResponse(response, fallbackMessage) {
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    throw new Error(data?.message || fallbackMessage);
  }
  return data;
}

export const REPORT_TYPES = ["Lost", "Found"];

export const ITEM_CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];

export const ITEM_STATUSES = ["Open", "Claimed", "Returned"];

export async function getItems(filters = {}) {
  const params = new URLSearchParams();
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.reportType && filters.reportType !== "All") {
    params.set("reportType", filters.reportType);
  }
  if (filters.category && filters.category !== "All") {
    params.set("category", filters.category);
  }
  if (filters.status && filters.status !== "All") {
    params.set("status", filters.status);
  }

  const query = params.toString();
  const url = `${API_BASE_URL}/items${query ? `?${query}` : ""}`;
  const response = await fetch(url);
  return handleResponse(response, "Failed to fetch item reports.");
}

export async function getItemById(id) {
  const response = await fetch(`${API_BASE_URL}/items/${encodeURIComponent(id)}`);
  return handleResponse(response, "Failed to fetch item details.");
}

export async function createItem(itemData) {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response, "Failed to submit item report.");
}

export async function updateItem(id, updates) {
  const response = await fetch(`${API_BASE_URL}/items/${encodeURIComponent(id)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  return handleResponse(response, "Failed to update item report.");
}

export async function deleteItem(id) {
  const response = await fetch(`${API_BASE_URL}/items/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
  return handleResponse(response, "Failed to delete item report.");
}
