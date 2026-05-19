import Link from "next/link";

export default function AuditLogsPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-6 px-6 py-6">
        <aside className="w-[280px] rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-700 text-white text-lg font-bold">A</div>
            <div>
              <p className="text-sm font-semibold text-slate-700">AlyahDentalERP</p>
              <p className="text-xs text-slate-400">Super Admin Portal</p>
            </div>
          </div>

          <nav className="space-y-2">
            {[
              { label: "Overview Dashboard", href: "/", active: false },
              { label: "Clinic Directory", href: "/clinic-directory", active: false },
              { label: "Subscriptions & Billing", href: "/subscriptions", active: false },
              { label: "Audit Logs", href: "/audit-logs", active: true },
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
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Dr. Sarah Alyah</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">System Director</p>
          </div>
        </aside>

        <main className="grid flex-1 grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">System Audit & Security</p>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Comprehensive immutable trail of all administrative and system-level actions.
                </p>
              </div>
              <div className="inline-flex items-center gap-3 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                Live System Monitoring Active
              </div>
            </div>
          </section>

          <section className="col-span-12 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="grid gap-6">
              <div className="rounded-[32px] border border-rose-100 bg-rose-50 p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-base font-semibold text-rose-700">Critical Security Alerts</p>
                  <span className="rounded-full border border-rose-200 bg-white px-3 py-1 text-xs font-semibold text-rose-700">
                    2 Active
                  </span>
                </div>
                <div className="mt-6 space-y-4">
                  {[{
                    title: "Multiple failed login attempts",
                    detail: "IP: 192.168.1.104 • Central Clinic Branch • 5 min ago",
                  }, {
                    title: "Unauthorized DB Access Attempt",
                    detail: "Service: BillingAPI • System Error ID: #8821 • 12 min ago",
                  }].map((alert) => (
                    <div key={alert.title} className="rounded-[24px] border border-rose-100 bg-white p-4 shadow-sm">
                      <div className="flex items-start gap-3">
                        <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">!</span>
                        <div>
                          <p className="font-semibold text-slate-950">{alert.title}</p>
                          <p className="mt-1 text-sm text-slate-500">{alert.detail}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 text-sm font-semibold text-rose-600 hover:text-rose-700">
                  <Link href="#">Review all security incidents →</Link>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Log Filtering</p>
                    <p className="mt-1 text-sm text-slate-500">Refine the audit trail by branch, action type, and date range.</p>
                  </div>
                  <button className="rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
                    Clear All
                  </button>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Clinic Branch</p>
                    <p className="mt-3 text-sm font-semibold text-slate-900">All Branches</p>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Action Category</p>
                    <p className="mt-3 text-sm font-semibold text-slate-900">All Actions</p>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Date Range</p>
                    <p className="mt-3 text-sm font-semibold text-slate-900">Oct 01 - Oct 24</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {[
                    { label: "Role: Admin", bg: "bg-slate-100 text-slate-600" },
                    { label: "Action: Deleted", bg: "bg-slate-100 text-slate-600" },
                  ].map((chip) => (
                    <span key={chip.label} className={`inline-flex rounded-full px-3 py-2 text-xs font-semibold ${chip.bg}`}>{chip.label}</span>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Data Integrity Check</p>
                    <p className="mt-2 text-sm text-slate-500">Last automated chain verification completed successfully at 06:00 GMT today. No discrepancies found.</p>
                  </div>
                  <button className="inline-flex h-12 items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 px-5 text-sm font-semibold text-slate-900 hover:bg-slate-100">
                    Run Manual Validation
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-4 pb-4">
                <p className="text-sm font-semibold text-slate-950">Immutable Audit Trail</p>
                <p className="text-sm text-slate-500">Showing 1-25 of 1,204 entries</p>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-4">Timestamp</th>
                      <th className="px-4 py-4">Authorized User</th>
                      <th className="px-4 py-4">System Action</th>
                      <th className="px-4 py-4">Affected Clinic</th>
                      <th className="px-4 py-4">IP Address</th>
                      <th className="px-4 py-4">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {[
                      {
                        time: "Oct 24, 2023 14:22:15 GMT",
                        user: "John Doe",
                        role: "Super Admin",
                        action: "Changed Subscription",
                        actionTag: "Tier: Pro → Enterprise",
                        clinic: "Downtown Dental Care",
                        branch: "Branch ID: #DDC-09",
                        ip: "192.168.1.45",
                        status: "text-amber-700 bg-amber-100",
                      },
                      {
                        time: "Oct 24, 2023 13:05:42 GMT",
                        user: "Alice Smith",
                        role: "Clinic Manager",
                        action: "Deleted Patient",
                        actionTag: "Record ID: #P-29938",
                        clinic: "Eastside Orthodontics",
                        branch: "Branch ID: #ESO-12",
                        ip: "203.0.113.12",
                        status: "text-slate-700 bg-slate-100",
                      },
                      {
                        time: "Oct 24, 2023 12:58:31 GMT",
                        user: "System Service",
                        role: "Automatic Block",
                        action: "Failed Auth",
                        actionTag: "5 Sequential Failures",
                        clinic: "Global Network",
                        branch: "System Wide",
                        ip: "45.23.11.99",
                        status: "text-rose-700 bg-rose-100",
                      },
                      {
                        time: "Oct 24, 2023 11:45:00 GMT",
                        user: "Sarah Alyah",
                        role: "Super Admin",
                        action: "Update API Key",
                        actionTag: "Service: Twilio Gateway",
                        clinic: "Corporate HQ",
                        branch: "Global Service",
                        ip: "192.168.1.1",
                        status: "text-slate-700 bg-slate-100",
                      },
                    ].map((entry) => (
                      <tr key={`${entry.time}-${entry.user}`} className="hover:bg-slate-50">
                        <td className="px-4 py-4 align-top">
                          <div className="text-sm font-semibold text-slate-950">{entry.time}</div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">{entry.user.split(" ").map((n) => n[0]).join("")}</span>
                            <div>
                              <p className="font-semibold text-slate-950">{entry.user}</p>
                              <p className="text-xs text-slate-500">{entry.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <div className="text-sm font-semibold text-slate-950">{entry.action}</div>
                          <div className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${entry.status}`}>{entry.actionTag}</div>
                        </td>
                        <td className="px-4 py-4 align-top">
                          <div className="font-semibold text-slate-950">{entry.clinic}</div>
                          <div className="text-xs text-slate-500">{entry.branch}</div>
                        </td>
                        <td className="px-4 py-4 align-top text-slate-600">{entry.ip}</td>
                        <td className="px-4 py-4 align-top text-slate-600">•••</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <div>Records per page: 25</div>
                <div className="flex items-center gap-3">
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">Previous</button>
                  <button className="rounded-full bg-slate-900 px-4 py-2 text-white">1</button>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">2</button>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">3</button>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">Next</button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
