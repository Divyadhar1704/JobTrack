import {
  BriefcaseBusiness,
  CalendarDays,
  MessageSquareText,
  Trophy,
} from "lucide-react";
import JobTable from "../components/JobTable";
import StatCard from "../components/StatCard";

export default function DashboardPage({
  jobs,
  stats,
  onAdd,
  onDelete,
  onEdit,
  onViewApplications,
}) {
  const active = (stats?.byStatus?.Applied || 0) + (stats?.byStatus?.Interview || 0);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-blue-700">Your job search</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            A clear view of your applications and next steps.
          </p>
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          onClick={onAdd}
          type="button"
        >
          <BriefcaseBusiness aria-hidden="true" size={17} />
          Add application
        </button>
      </div>

      <section aria-label="Application statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          accent="bg-blue-50 text-blue-700"
          caption="All tracked opportunities"
          Icon={BriefcaseBusiness}
          title="Total applications"
          value={stats?.total ?? 0}
        />
        <StatCard
          accent="bg-amber-50 text-amber-700"
          caption="Applied or interviewing"
          Icon={CalendarDays}
          title="In progress"
          value={active}
        />
        <StatCard
          accent="bg-violet-50 text-violet-700"
          caption="Conversations in motion"
          Icon={MessageSquareText}
          title="Interviews"
          value={stats?.interviews ?? 0}
        />
        <StatCard
          accent="bg-emerald-50 text-emerald-700"
          caption="Offers received"
          Icon={Trophy}
          title="Offers"
          value={stats?.offers ?? 0}
        />
      </section>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">Recent applications</h2>
            <p className="mt-1 text-sm text-slate-500">The latest opportunities you are tracking.</p>
          </div>
          <button
            className="self-start text-sm font-semibold text-blue-700 hover:text-blue-800 sm:self-auto"
            onClick={onViewApplications}
            type="button"
          >
            View all applications
          </button>
        </div>
        <JobTable
          emptyDescription="Add your first opportunity to start building an organized job search."
          emptyTitle="No applications yet"
          jobs={jobs.slice(0, 5)}
          onAdd={onAdd}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      </section>
    </div>
  );
}
