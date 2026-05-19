import Link from "next/link";

export default function SubscriptionsPage() {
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
              { label: "Subscriptions & Billing", href: "/subscriptions", active: true },
              { label: "Audit Logs", href: "/audit-logs", active: false },
              { label: "System Settings", href: "/system-settings", active: false },
            ].map((item) => (
              <Link key={item.label} href={item.href} className={`flex w-full items-center rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                item.active
                  ? "bg-slate-100 text-slate-950 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 rounded-[28px] bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Dr. Admin</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">System Master</p>
          </div>
        </aside>

        <main className="grid flex-1 grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Subscriptions & Billing</p>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Oversee financial health and subscription lifecycle across the dental network.
                </p>
              </div>
            </div>
          </section>

          <section className="col-span-12 grid gap-6 xl:grid-cols-[2fr_1fr]">
            <div className="grid gap-6">
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    title: "Total Revenue (YTD)",
                    value: "1,248,500",
                    currency: "ETB",
                    note: "+12.5% from last year",
                    accent: "text-sky-700",
                  },
                  {
                    title: "Pending Invoices",
                    value: "84,200",
                    currency: "ETB",
                    note: "14 outstanding payments",
                    accent: "text-rose-700",
                  },
                  {
                    title: "Projected Revenue (Next month)",
                    value: "156,000",
                    currency: "ETB",
                    note: "Includes 5 upcoming renewals",
                    accent: "text-slate-700",
                  },
                ].map((card) => (
                  <div key={card.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500">{card.title}</p>
                        <p className="mt-4 text-3xl font-semibold text-slate-950">
                          {card.value} <span className="text-base font-medium text-slate-500">{card.currency}</span>
                        </p>
                      </div>
                      <div className={`rounded-3xl bg-slate-100 px-3 py-2 text-xs font-semibold ${card.accent}`}>{card.note}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 pb-4 sm:pb-6">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Billing History</p>
                    <p className="text-sm text-slate-500">Latest invoice activity across the network.</p>
                  </div>
                  <button className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                    Export CSV
                  </button>
                </div>
                <div className="overflow-hidden rounded-[28px] border border-slate-200">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm text-slate-700">
                    <thead className="bg-slate-50 text-slate-500">
                      <tr>
                        <th className="px-4 py-4">Invoice ID</th>
                        <th className="px-4 py-4">Clinic Name</th>
                        <th className="px-4 py-4">Amount (ETB)</th>
                        <th className="px-4 py-4">Date</th>
                        <th className="px-4 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {[
                        { id: "#INV-9821", clinic: "Addis Dental Care", amount: "15,000", date: "Oct 12, 2023", status: "Paid", badge: "bg-emerald-100 text-emerald-700" },
                        { id: "#INV-9820", clinic: "Unity Smile Center", amount: "10,000", date: "Oct 10, 2023", status: "Pending", badge: "bg-amber-100 text-amber-700" },
                        { id: "#INV-9819", clinic: "Girma Orthodontics", amount: "7,000", date: "Oct 05, 2023", status: "Overdue", badge: "bg-rose-100 text-rose-700" },
                        { id: "#INV-9818", clinic: "Skyline Dental", amount: "15,000", date: "Sep 28, 2023", status: "Paid", badge: "bg-emerald-100 text-emerald-700" },
                      ].map((invoice) => (
                        <tr key={invoice.id} className="hover:bg-slate-50">
                          <td className="px-4 py-4 font-semibold text-slate-950">{invoice.id}</td>
                          <td className="px-4 py-4 text-slate-600">{invoice.clinic}</td>
                          <td className="px-4 py-4 text-slate-600">{invoice.amount}</td>
                          <td className="px-4 py-4 text-slate-600">{invoice.date}</td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${invoice.badge}`}>{invoice.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-950">Tier Pricing Management</p>
                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {[
                    {
                      tier: "Basic",
                      price: "7,000",
                      features: ["Up to 3 staff members", "Basic Patient Records"],
                      label: "ETB / Month",
                      active: false,
                    },
                    {
                      tier: "Pro",
                      price: "10,000",
                      features: ["Up to 10 staff members", "Advanced Reporting"],
                      label: "ETB / Month",
                      active: true,
                    },
                    {
                      tier: "Enterprise",
                      price: "15,000",
                      features: ["Unlimited staff", "White-label portal"],
                      label: "ETB / Month",
                      active: false,
                    },
                  ].map((plan) => (
                    <div key={plan.tier} className={`rounded-[28px] border p-5 shadow-sm ${plan.active ? "border-slate-900 bg-slate-950 text-white" : "border-slate-200 bg-white text-slate-900"}`}>
                      <div className="flex items-center justify-between gap-3">
                        <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] ${plan.active ? "bg-white/10 text-slate-100" : "bg-slate-100 text-slate-500"}`}>{plan.tier}</span>
                        {plan.active && <span className="rounded-full bg-sky-700 px-2 py-1 text-[11px] font-semibold uppercase text-white">Popular</span>}
                      </div>
                      <div className="mt-6">
                        <p className="text-4xl font-semibold">{plan.price}</p>
                        <p className="mt-1 text-sm font-medium text-slate-400">{plan.label}</p>
                      </div>
                      <div className="mt-6 space-y-3">
                        {plan.features.map((feature) => (
                          <div key={feature} className="flex items-center gap-3 text-sm text-slate-400">
                            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <button className={`mt-6 w-full rounded-3xl px-4 py-3 text-sm font-semibold transition ${plan.active ? "bg-sky-600 text-white hover:bg-sky-500" : "border border-slate-300 bg-white text-slate-900 hover:border-slate-400"}`}>
                        Update Pricing
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="grid gap-6">
              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Upcoming Renewals</p>
                    <p className="mt-1 text-sm text-slate-500">30 Days</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">30 Days</div>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    {
                      name: "Blue Nile Dental",
                      plan: "Enterprise Plan",
                      amount: "15,000 ETB",
                      days: "In 3 days",
                      badge: "text-slate-800 bg-slate-100",
                    },
                    {
                      name: "St. Mary's Clinic",
                      plan: "Pro Plan",
                      amount: "10,000 ETB",
                      days: "In 12 days",
                      badge: "text-slate-800 bg-slate-100",
                    },
                    {
                      name: "Ethio Dent",
                      plan: "Basic Plan",
                      amount: "7,000 ETB",
                      days: "In 28 days",
                      badge: "text-slate-800 bg-slate-100",
                    },
                  ].map((renewal) => (
                    <div key={renewal.name} className="rounded-[28px] border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-slate-950">{renewal.name}</p>
                          <p className="mt-1 text-sm text-slate-500">{renewal.plan}</p>
                        </div>
                        <div className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">{renewal.days}</div>
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-4">
                        <span className="text-sm font-semibold text-slate-900">{renewal.amount}</span>
                        {renewal.name === "Blue Nile Dental" ? (
                          <button className="inline-flex h-10 items-center justify-center rounded-3xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">
                            Notify Clinic
                          </button>
                        ) : (
                          <span className={`rounded-3xl px-3 py-2 text-xs font-semibold ${renewal.badge}`}>{renewal.days}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-6 w-full rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800">
                  View All Renewals
                </button>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">Revenue Split</p>
                    <p className="mt-1 text-sm text-slate-500">Subscription mix by tier</p>
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-center">
                  <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full bg-slate-100">
                    <div className="absolute inset-0 rounded-full bg-slate-950" />
                    <div className="absolute inset-6 rounded-full bg-white" />
                    <div className="absolute inset-0 rounded-full border-[22px] border-slate-100" style={{
                      backgroundImage: "conic-gradient(#0f172a 0% 70%, #2563eb 70% 90%, #fbbf24 90% 100%)",
                    }} />
                    <div className="relative text-center">
                      <p className="text-xl font-semibold text-slate-950">70%</p>
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Enterprise</p>
                    </div>
                  </div>
                </div>
                <div className="mt-8 space-y-4 text-sm text-slate-700">
                  <div className="flex items-center justify-between">
                    <span>Enterprise (15k)</span>
                    <span>70%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Pro (10k)</span>
                    <span>20%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Basic (7k)</span>
                    <span>10%</span>
                  </div>
                </div>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}
