import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const normalizedApiUrl = configuredApiUrl.replace(/\/+$/, "");
const apiBaseURL = normalizedApiUrl.endsWith("/api")
  ? normalizedApiUrl
  : `${normalizedApiUrl}/api`;

const api = axios.create({
  baseURL: apiBaseURL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

export async function listJobs({ search = "", status = "All", sortBy = "appliedDate", order = "desc" } = {}) {
  const params = { sortBy, order };
  if (search.trim()) params.q = search.trim();
  if (status !== "All") params.status = status;
  const { data } = await api.get("/jobs", { params });
  return data.jobs;
}

export async function getJobStats() {
  const { data } = await api.get("/jobs/stats");
  return data.stats;
}

export async function createJob(values) {
  const { data } = await api.post("/jobs", values);
  return data.job;
}

export async function updateJob(id, values) {
  const { data } = await api.put(`/jobs/${id}`, values);
  return data.job;
}

export async function deleteJob(id) {
  await api.delete(`/jobs/${id}`);
}

export function getErrorMessage(error) {
  const data = error.response?.data;
  const details = data?.errors
    ?.map((item) => item.message)
    .filter(Boolean)
    .join(" ");
  return [data?.message, details].filter(Boolean).join(" ") || error.message || "Something went wrong.";
}
