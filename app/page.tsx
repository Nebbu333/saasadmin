import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-6 py-6">
        <aside className="w-[280px] rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white text-lg font-bold">A</div>
            <div>
              <p className="text-sm font-semibold text-slate-700">AlyahDentalERP</p>
              <p className="text-xs text-slate-400">Super Admin Portal</p>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { label: "Overview Dashboard", href: "/", active: true },
              { label: "Clinic Directory", href: "/clinic-directory", active: false },
              { label: "Subscriptions & Billing", href: "/subscriptions", active: false },
              { label: "Audit Logs", href: "/audit-logs", active: false },
              { label: "System Settings", href: "/system-settings", active: false },
            ].map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex w-full items-center rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                  item.active
                    ? "bg-slate-100 text-slate-950 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 rounded-[28px] bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Admin User</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Super Administrator</p>
          </div>
        </aside>

        <main className="grid flex-1 grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Global Operations Overview</p>
                <h1 className="mt-3 text-3xl font-semibold text-slate-950 sm:text-4xl">
                  Real-time health and performance metrics for the AlyahDentalERP network.
                </h1>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex items-center rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-600 shadow-sm">
                  <span className="mr-3 text-slate-400">🔍</span>
                  <input
                    type="text"
                    placeholder="Search clinics, transactions, or logs..."
                    className="w-full bg-transparent pr-2 text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <button className="inline-flex h-12 items-center justify-center rounded-3xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Last 30 days
                </button>
              </div>
            </div>
          </section>

          <section className="col-span-12 grid gap-6 xl:grid-cols-[1.16fr_0.84fr]">
            <div className="grid gap-6">
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Total Registered Clinics",
                    value: "1,248",
                    subtitle: "Across 14 regions",
                    badge: "+12%",
                    badgeClass: "bg-emerald-100 text-emerald-700",
                  },
                  {
                    title: "Active Subscriptions",
                    value: "1,102",
                    subtitle: "88.4% retention rate",
                    badge: "+4%",
                    badgeClass: "bg-sky-100 text-sky-700",
                  },
                  {
                    title: "Monthly Revenue (ETB)",
                    value: "4.2M",
                    subtitle: "Target: 5.0M ETB",
                    badge: "+22%",
                    badgeClass: "bg-amber-100 text-amber-700",
                  },
                ].map((card) => (
                  <div key={card.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500">{card.title}</p>
                        <p className="mt-4 text-3xl font-semibold text-slate-950">{card.value}</p>
                      </div>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${card.badgeClass}`}>{card.badge}</span>
                    </div>
                    <p className="mt-5 text-sm text-slate-500">{card.subtitle}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">Revenue Growth</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-400">This Year</p>
                  </div>
                  <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
                    2026
                  </div>
                </div>
                <div className="mt-8 flex items-end gap-3">
                  {[
                    { month: "JAN", value: 38, height: 80 },
                    { month: "FEB", value: 44, height: 92 },
                    { month: "MAR", value: 52, height: 108 },
                    { month: "APR", value: 48, height: 100 },
                    { month: "MAY", value: 60, height: 126 },
                    { month: "JUN", value: 70, height: 148 },
                    { month: "JUL", value: 64, height: 136 },
                    { month: "AUG", value: 78, height: 166 },
                    { month: "SEP", value: 82, height: 176 },
                  ].map((bar) => (
                    <div key={bar.month} className="flex h-40 flex-col items-center justify-end gap-2">
                      <div className="relative flex w-12 items-end justify-center">
                        <span className="pointer-events-none absolute -top-6 text-xs font-semibold text-slate-500">{bar.value}</span>
                        <div className="w-full rounded-full bg-slate-100" style={{ height: `${bar.height}px` }} />
                      </div>
                      <span className="mt-2 text-[11px] uppercase tracking-[0.2em] text-slate-400">{bar.month}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 pb-4">
                  <div>
                    <p className="text-base font-semibold text-slate-950">Recent Clinic Onboarding</p>
                  </div>
                  <button className="text-sm font-semibold text-sky-600 hover:text-sky-700">View Directory</button>
                </div>
                <div className="overflow-hidden rounded-[28px] border border-slate-200">
                  <table className="min-w-full text-left text-sm text-slate-700">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-4 py-4">Clinic Name</th>
                        <th className="px-4 py-4">Location</th>
                        <th className="px-4 py-4">Subscription</th>
                        <th className="px-4 py-4">Status</th>
                        <th className="px-4 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {[
                        {
                          name: "Selam Dental Clinic",
                          id: "AL-0821",
                          location: "Addis Ababa",
                          plan: "PRO",
                          status: "Active",
                          statusClass: "bg-emerald-100 text-emerald-700",
                        },
                        {
                          name: "Sunshine Smile Care",
                          id: "AL-8832",
                          location: "Adama",
                          plan: "ENTERPRISE",
                          status: "Active",
                          statusClass: "bg-emerald-100 text-emerald-700",
                        },
                        {
                          name: "Red Sea Dental",
                          id: "AL-8810",
                          location: "Hawassa",
                          plan: "BASIC",
                          status: "Pending Setup",
                          statusClass: "bg-amber-100 text-amber-700",
                        },
                        {
                          name: "Unity Oral Health",
                          id: "AL-8795",
                          location: "Bahir Dar",
                          plan: "PRO",
                          status: "Active",
                          statusClass: "bg-emerald-100 text-emerald-700",
                        },
                        {
                          name: "Blue Nile Clinic",
                          id: "AL-8792",
                          location: "Gondar",
                          plan: "PRO",
                          status: "Expiring Soon",
                          statusClass: "bg-amber-100 text-amber-700",
                        },
                      ].map((clinic) => (
                        <tr key={clinic.id} className="hover:bg-slate-50">
                          <td className="px-4 py-4">
                            <div className="text-sm font-semibold text-slate-950">{clinic.name}</div>
                            <div className="text-xs text-slate-400">ID: {clinic.id}</div>
                          </td>
                          <td className="px-4 py-4 text-slate-600">{clinic.location}</td>
                          <td className="px-4 py-4 text-slate-600 uppercase tracking-[0.12em] text-slate-500">{clinic.plan}</td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold ${clinic.statusClass}`}>
                              {clinic.status}
                            </span>
                          </td>
                          <td className="px-4 py-4 text-slate-500">•••</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <aside className="grid gap-6">
              <div className="rounded-[32px] border border-slate-200 bg-slate-950 p-6 text-white shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-400">System Health</p>
                    <p className="mt-3 text-2xl font-semibold">Main Server</p>
                  </div>
                  <div className="rounded-3xl bg-slate-800 px-3 py-2 text-sm text-slate-300">Live</div>
                </div>
                <div className="mt-6 space-y-3">
                  {[
                    { label: "SMS Gateway", status: "Online" },
                    { label: "Database", status: "Online" },
                  ].map((item) => (
                    <div key={item.label} className="rounded-3xl bg-slate-900/70 px-4 py-3">
                      <div className="flex items-center justify-between text-sm text-slate-200">
                        <span>{item.label}</span>
                        <span className="text-emerald-300">{item.status}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-[28px] bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Tier Breakdown</p>
                  <div className="mt-3 space-y-3 text-sm text-slate-300">
                    <div className="flex items-center justify-between">
                      <span>Basic Tier</span>
                      <span className="text-slate-400">18%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[18%] bg-sky-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Pro Tier</span>
                      <span className="text-slate-400">42%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[42%] bg-emerald-500" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Enterprise</span>
                      <span className="text-slate-400">40%</span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full w-[40%] bg-amber-500" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Quick Alerts</p>
                    <p className="mt-1 text-xs text-slate-500">Important system notices</p>
                  </div>
                  <button className="rounded-3xl bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">Manage</button>
                </div>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center gap-3 rounded-3xl border border-rose-100 bg-rose-50 px-4 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">!</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Low SMS Balance</p>
                      <p className="text-sm text-slate-500">Only 1,200 SMS left for the current cycle.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-200 text-slate-700">⏳</div>
                    <div>
                      <p className="text-sm font-semibold text-slate-950">Scheduled Maintenance</p>
                      <p className="text-sm text-slate-500">Database backup starts at 02:00 AM UTC.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-sky-950 p-6 text-white shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Expansion Pack</p>
                    <p className="mt-3 text-xl font-semibold">Grow your network faster</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-800 text-white">+</div>
                </div>
                <p className="mt-5 text-sm text-sky-200">You have 15 pending clinic onboarding requests waiting in the approval queue.</p>
                <button className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-3xl bg-white text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
                  Preview Plans
                </button>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}
