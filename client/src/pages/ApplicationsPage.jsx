import { ArrowDownWideNarrow, ArrowUpWideNarrow, Plus, Search } from "lucide-react";
import JobTable from "../components/JobTable";

export default function ApplicationsPage({
  jobs,
  onAdd,
  onDelete,
  onEdit,
  order,
  search,
  setOrder,
  setSearch,
  setSortBy,
  setStatus,
  sortBy,
  status,
}) {
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-700">Your pipeline</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Applications
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Search, sort, and keep every opportunity up to date.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          onClick={onAdd}
          type="button"
        >
          <Plus aria-hidden="true" size={18} />
          Add application
        </button>
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center">
          <label className="relative min-w-0 flex-1">
            <span className="sr-only">Search applications</span>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              size={17}
            />
            <input
              className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search company, role, or location"
              type="search"
              value={search}
            />
          </label>
          <label className="text-sm text-slate-600">
            <span className="sr-only">Filter by status</span>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:w-auto"
              onChange={(event) => setStatus(event.target.value)}
              value={status}
            >
              <option value="All">All statuses</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Offer</option>
              <option>Rejected</option>
              <option>Withdrawn</option>
            </select>
          </label>
          <label className="text-sm text-slate-600">
            <span className="sr-only">Sort applications by</span>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:w-auto"
              onChange={(event) => setSortBy(event.target.value)}
              value={sortBy}
            >
              <option value="appliedDate">Application date</option>
              <option value="company">Company</option>
              <option value="role">Role</option>
              <option value="status">Status</option>
            </select>
          </label>
          <button
            aria-label={`Sort ${order === "asc" ? "descending" : "ascending"}`}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 p-2.5 text-slate-600 hover:bg-slate-50"
            onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
            title={`Currently ${order === "asc" ? "ascending" : "descending"}`}
            type="button"
          >
            {order === "asc" ? <ArrowUpWideNarrow size={17} /> : <ArrowDownWideNarrow size={17} />}
          </button>
        </div>
        <JobTable
          emptyDescription="Try a different search or status, or add an application to your tracker."
          emptyTitle="No matching applications"
          jobs={jobs}
          onAdd={onAdd}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      </section>
    </div>
  );
}
