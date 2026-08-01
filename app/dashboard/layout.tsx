import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

const navItems = [
  { name: "Overview", href: "/dashboard" },
  { name: "Revenue", href: "/dashboard" },
  { name: "Orders", href: "/dashboard" },
  { name: "Customers", href: "/dashboard" },
  { name: "Problems", href: "/dashboard" },
];

export const metadata: Metadata = {
  title: "AI Revenue Recovery Dashboard",
  description: "Phase 1 dashboard for monitoring revenue recovery opportunities.",
};

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen flex-col lg:flex-row">
        <aside className="w-full border-b border-slate-200 bg-white/80 px-4 py-5 backdrop-blur lg:w-72 lg:border-b-0 lg:border-r lg:px-6">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-sm font-semibold text-white">
              AI
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Revenue Recovery</p>
              <p className="text-sm text-slate-500">Operations</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          <header className="border-b border-slate-200 bg-white/90 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
                  Phase 1
                </p>
                <h1 className="text-xl font-semibold text-slate-900">
                  AI Revenue Recovery Dashboard
                </h1>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 md:block">
                  Live recovery signals
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                  KP
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
