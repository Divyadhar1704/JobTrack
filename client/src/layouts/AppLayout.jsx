import { useState } from "react";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "applications", label: "Applications", Icon: BriefcaseBusiness },
];

export default function AppLayout({ activePage, onNavigate, children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(page) {
    onNavigate(page);
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center gap-3 px-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <BriefcaseBusiness aria-hidden="true" size={21} />
          </span>
          <span className="text-lg font-semibold tracking-tight">JobTrack</span>
          <button
            aria-label="Close navigation"
            className="ml-auto rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <X size={19} />
          </button>
        </div>
        <nav aria-label="Main navigation" className="space-y-1 px-3 py-5">
          {navigation.map(({ id, label, Icon }) => (
            <button
              aria-current={activePage === id ? "page" : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                activePage === id
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
              key={id}
              onClick={() => navigate(id)}
            >
              <Icon aria-hidden="true" size={18} />
              {label}
            </button>
          ))}
        </nav>
        <div className="mt-auto border-t border-slate-100 px-6 py-5 text-xs leading-5 text-slate-500">
          Keep your search organized, one opportunity at a time.
        </div>
      </aside>

      <div className="min-h-screen md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <button
            aria-label="Open navigation"
            className="mr-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
          <div className="text-sm font-medium text-slate-600">
            {activePage === "dashboard" ? "Overview" : "Your applications"}
          </div>
          <div className="ml-auto text-sm text-slate-500">Job search workspace</div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-8">{children}</main>
      </div>
    </div>
  );
}
