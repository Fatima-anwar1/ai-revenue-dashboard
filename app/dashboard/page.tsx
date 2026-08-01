import dashboardData from "../../lib/mockData";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600">
          Overview
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Revenue recovery health snapshot
        </h2>
        <p className="text-sm text-slate-600">
          Monitor the events influencing revenue and prioritize AI-guided actions.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {dashboardData.stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-slate-900">{stat.value}</p>
            <p
              className={`mt-2 text-sm font-medium ${
                stat.positive ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {stat.change}
            </p>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              🚨 Revenue problems detected
            </h3>
            <p className="text-sm text-slate-600">
              AI has surfaced three recovery opportunities with potential losses.
            </p>
          </div>
          <span className="w-fit rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-700">
            3 issues
          </span>
        </div>

        <div className="space-y-3">
          {dashboardData.problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-slate-900">{problem.title}</h4>
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">
                      {problem.severity}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{problem.description}</p>
                </div>
                <div className="rounded-lg bg-white px-3 py-2 text-sm shadow-sm">
                  <p className="font-semibold text-slate-900">Estimated loss</p>
                  <p className="text-violet-600">{problem.estimatedLoss}</p>
                  <p className="text-xs text-slate-500">{problem.trend}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-violet-200 bg-violet-50 p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">
              AI insight
            </p>
            <h3 className="text-xl font-semibold text-slate-900">
              {dashboardData.recommendation.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              {dashboardData.recommendation.description}
            </p>
          </div>
          <button
            type="button"
            className="inline-flex w-fit items-center justify-center rounded-full bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            {dashboardData.recommendation.cta}
          </button>
        </div>
      </section>
    </div>
  );
}
