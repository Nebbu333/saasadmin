import Link from "next/link";

export default function ClinicDirectoryPage() {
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
              { label: "Clinic Directory", href: "/clinic-directory", active: true },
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
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Dr. Sarah Johnson</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">System Director</p>
          </div>
        </aside>

        <main className="grid flex-1 grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Clinic Directory</p>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Manage your nationwide network of dental clinics and their operational status.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative flex items-center rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-600 shadow-sm">
                  <span className="mr-3 text-slate-400">🔍</span>
                  <input
                    type="text"
                    placeholder="Search clinics by name, ID or city..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
                  />
                </div>
                <button className="inline-flex h-12 items-center justify-center rounded-3xl bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800">
                  Add New Clinic
                </button>
              </div>
            </div>
          </section>

          <section className="col-span-12 grid gap-6">
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: "Total Clinics", value: "124", metric: "+4.2%", color: "text-sky-700" },
                { label: "Active Subscriptions", value: "118", metric: null, color: "text-slate-900" },
                { label: "Pending Renewal", value: "6", metric: null, color: "text-amber-700" },
                { label: "Suspended", value: "2", metric: null, color: "text-rose-700" },
              ].map((card) => (
                <div key={card.label} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-slate-500">{card.label}</p>
                      <p className={`mt-4 text-3xl font-semibold ${card.color}`}>{card.value}</p>
                    </div>
                    {card.metric ? (
                      <span className="rounded-3xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-600">{card.metric}</span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-950">Filters</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">All Clinics 124</button>
                  <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Active</button>
                  <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">Enterprise</button>
                  <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">More Filter</button>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="overflow-hidden rounded-[28px] border border-slate-200">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-4">Clinic Name</th>
                      <th className="px-4 py-4">Location</th>
                      <th className="px-4 py-4">Contact Person</th>
                      <th className="px-4 py-4">Joined Date</th>
                      <th className="px-4 py-4">Subscription</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-4 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {[
                      {
                        initials: "SM",
                        name: "Smile Makers Center",
                        location: "Dubai, UAE",
                        contact: "Ahmed Al-Farsi",
                        role: "Clinical Director",
                        date: "Oct 12, 2023",
                        plan: "Enterprise",
                        status: "Active",
                        statusClass: "bg-emerald-100 text-emerald-700",
                      },
                      {
                        initials: "PD",
                        name: "Pearl Dental Clinic",
                        location: "Abu Dhabi, UAE",
                        contact: "Dr. Elena Rossi",
                        role: "Owner",
                        date: "Jan 05, 2024",
                        plan: "Professional",
                        status: "Active",
                        statusClass: "bg-emerald-100 text-emerald-700",
                      },
                      {
                        initials: "CD",
                        name: "City Dental Hub",
                        location: "Sharjah, UAE",
                        contact: "Mark Thompson",
                        role: "Manager",
                        date: "Aug 22, 2023",
                        plan: "Basic",
                        status: "Suspended",
                        statusClass: "bg-rose-100 text-rose-700",
                      },
                      {
                        initials: "OD",
                        name: "Oasis Dental Spa",
                        location: "Ras Al Khaimah, UAE",
                        contact: "Sarah Jenkins",
                        role: "Lead Dentist",
                        date: "Feb 14, 2024",
                        plan: "Enterprise",
                        status: "Active",
                        statusClass: "bg-emerald-100 text-emerald-700",
                      },
                    ].map((clinic) => (
                      <tr key={clinic.name} className="hover:bg-slate-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-700">
                              {clinic.initials}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-950">{clinic.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-slate-600">{clinic.location}</td>
                        <td className="px-4 py-4">
                          <p className="font-semibold text-slate-950">{clinic.contact}</p>
                          <p className="text-xs text-slate-400">{clinic.role}</p>
                        </td>
                        <td className="px-4 py-4 text-slate-600">{clinic.date}</td>
                        <td className="px-4 py-4">
                          <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
                            {clinic.plan}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${clinic.statusClass}`}>{clinic.status}</span>
                        </td>
                        <td className="px-4 py-4 text-slate-500">•••</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <div>Showing 1 - 4 of 124 clinics</div>
                <div className="flex items-center gap-3">
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">1</button>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">2</button>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">3</button>
                  <span className="text-slate-400">…</span>
                  <button className="rounded-full border border-slate-200 bg-white px-3 py-2 text-slate-600 hover:bg-slate-50">31</button>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
