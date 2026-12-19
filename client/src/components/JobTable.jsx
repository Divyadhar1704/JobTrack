import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import EmptyState from "./EmptyState";
import StatusBadge from "./StatusBadge";

function displayDate(value) {
  if (!value) return "—";
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(value));
}

export default function JobTable({ jobs, onEdit, onDelete, onAdd, emptyTitle, emptyDescription }) {
  if (!jobs.length) {
    return (
      <EmptyState
        action={
          onAdd && (
            <button
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              onClick={onAdd}
              type="button"
            >
              Add your first application
            </button>
          )
        }
        description={emptyDescription}
        title={emptyTitle}
      />
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] divide-y divide-slate-200 text-left">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3.5">Company / role</th>
            <th className="px-5 py-3.5">Location</th>
            <th className="px-5 py-3.5">Applied</th>
            <th className="px-5 py-3.5">Status</th>
            <th className="px-5 py-3.5">Salary</th>
            <th className="px-5 py-3.5"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {jobs.map((job) => (
            <tr className="hover:bg-slate-50/70" key={job._id}>
              <td className="px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-900">{job.company}</span>
                  {job.website && (
                    <a
                      aria-label={`Open ${job.company} job posting`}
                      className="text-slate-400 hover:text-blue-600"
                      href={job.website}
                      rel="noreferrer"
                      target="_blank"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
                <div className="mt-1 text-sm text-slate-500">{job.role}</div>
              </td>
              <td className="px-5 py-4 text-sm text-slate-600">{job.location || "—"}</td>
              <td className="px-5 py-4 text-sm text-slate-600">{displayDate(job.appliedDate)}</td>
              <td className="px-5 py-4"><StatusBadge status={job.status} /></td>
              <td className="px-5 py-4 text-sm text-slate-600">{job.salary || "—"}</td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-1">
                  <button
                    aria-label={`Edit ${job.company} application`}
                    className="rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-blue-700"
                    onClick={() => onEdit(job)}
                    type="button"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    aria-label={`Delete ${job.company} application`}
                    className="rounded-md p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                    onClick={() => onDelete(job)}
                    type="button"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
