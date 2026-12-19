import { useEffect, useState } from "react";
import AppLayout from "./layouts/AppLayout";
import ApplicationsPage from "./pages/ApplicationsPage";
import DashboardPage from "./pages/DashboardPage";
import JobFormModal from "./components/JobFormModal";
import LoadingState from "./components/LoadingState";
import {
  createJob,
  deleteJob,
  getErrorMessage,
  getJobStats,
  listJobs,
  updateJob,
} from "./services/jobService";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [modalJob, setModalJob] = useState(undefined);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [sortBy, setSortBy] = useState("appliedDate");
  const [order, setOrder] = useState("desc");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedSearch(search), 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");

    const filters =
      activePage === "applications"
        ? { search: debouncedSearch, status, sortBy, order }
        : {};

    Promise.all([listJobs(filters), getJobStats()])
      .then(([nextJobs, nextStats]) => {
        if (!active) return;
        setJobs(nextJobs);
        setStats(nextStats);
      })
      .catch((requestError) => {
        if (active) setError(getErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activePage, debouncedSearch, status, sortBy, order, refreshKey]);

  function openCreateForm() {
    setError("");
    setModalJob(null);
  }

  function openEditForm(job) {
    setError("");
    setModalJob(job);
  }

  async function saveJob(values) {
    setSaving(true);
    setError("");
    try {
      if (modalJob) {
        await updateJob(modalJob._id, values);
      } else {
        await createJob(values);
      }
      setModalJob(undefined);
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  async function removeJob(job) {
    if (!window.confirm(`Delete the ${job.role} application at ${job.company}?`)) return;
    setError("");
    try {
      await deleteJob(job._id);
      setRefreshKey((key) => key + 1);
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    }
  }

  const page =
    activePage === "dashboard" ? (
      <DashboardPage
        jobs={jobs}
        onAdd={openCreateForm}
        onDelete={removeJob}
        onEdit={openEditForm}
        onViewApplications={() => setActivePage("applications")}
        stats={stats}
      />
    ) : (
      <ApplicationsPage
        jobs={jobs}
        onAdd={openCreateForm}
        onDelete={removeJob}
        onEdit={openEditForm}
        order={order}
        search={search}
        setOrder={setOrder}
        setSearch={setSearch}
        setSortBy={setSortBy}
        setStatus={setStatus}
        sortBy={sortBy}
        status={status}
      />
    );

  return (
    <AppLayout activePage={activePage} onNavigate={setActivePage}>
      {error && (
        <div
          className="mb-6 flex items-start justify-between gap-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
          role="alert"
        >
          <span>{error}</span>
          <button
            className="shrink-0 font-semibold underline underline-offset-2"
            onClick={() => setRefreshKey((key) => key + 1)}
            type="button"
          >
            Retry
          </button>
        </div>
      )}
      {loading ? <LoadingState /> : page}
      {modalJob !== undefined && (
        <JobFormModal
          error={error}
          job={modalJob}
          onClose={() => {
            if (!saving) setModalJob(undefined);
          }}
          onClearError={() => setError("")}
          onSave={saveJob}
          saving={saving}
        />
      )}
    </AppLayout>
  );
}
