import Link from "next/link";

export default function SystemSettingsPage() {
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
              { label: "Audit Logs", href: "/audit-logs", active: false },
              { label: "System Settings", href: "/system-settings", active: true },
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
            <p className="mt-2 text-sm font-semibold text-slate-900">root@alyahdental.io</p>
          </div>
        </aside>

        <main className="grid flex-1 grid-cols-12 gap-6">
          <section className="col-span-12 rounded-[32px] bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">System Settings</p>
                <p className="mt-2 max-w-2xl text-sm text-slate-500">
                  Global configuration for multi-tenant orchestration, security protocols, and infrastructure.
                </p>
              </div>
            </div>
          </section>

          <section className="col-span-12 grid gap-6 xl:grid-cols-[0.95fr_0.45fr]">
            <div className="grid gap-6">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm md:w-[320px]">
                  <p className="text-sm font-semibold text-slate-900">Categories</p>
                  <div className="mt-6 space-y-2">
                    {[
                      { label: "General Settings", active: false },
                      { label: "Multi-Tenancy", active: false },
                      { label: "Security & RBAC", active: false },
                      { label: "API & Integrations", active: true },
                      { label: "Backup & Recovery", active: false },
                    ].map((item) => (
                      <button
                        key={item.label}
                        className={`flex w-full items-center gap-3 rounded-3xl px-4 py-4 text-left text-sm font-medium transition ${
                          item.active
                            ? "bg-slate-100 text-slate-950 shadow-sm"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">⚙️</span>
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-semibold text-slate-900">General Settings</p>
                  <p className="mt-2 text-sm text-slate-500">Core platform identity and regional localization settings.</p>
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Platform Display Name</span>
                      <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="AlyahDentalERP" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Global Support Email</span>
                      <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="ops@alyahdental.io" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Default Timezone</span>
                      <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                        <option>East Africa Time (UTC +03:00)</option>
                        <option>UTC</option>
                        <option>GMT</option>
                      </select>
                    </label>
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Base Currency</span>
                      <div className="flex items-center gap-3">
                        <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="ETB" />
                        <span className="rounded-3xl bg-slate-100 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">Ethiopian Birr</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Multi-Tenancy Configuration</p>
                <p className="mt-2 text-sm text-slate-500">Control clinic provisioning and resource isolation policies.</p>
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">Auto-Provisioning</p>
                      <p className="text-sm text-slate-500">Automatically create database schemas upon subscription.</p>
                    </div>
                    <button className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Enabled</button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Default Trial Period (Days)</span>
                      <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="14" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Storage Quota per Tenant (GB)</span>
                      <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="50" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Security Protocols</p>
                <p className="mt-2 text-sm text-slate-500">Global Role-Based Access Control (RBAC) and session management.</p>
                <div className="mt-6 space-y-4">
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-900">Enforce 2FA for Admins</p>
                    <p className="mt-1 text-sm text-slate-500">Require Two-Factor Authentication for all Super Admin and Clinic Admin roles.</p>
                    <button className="mt-4 inline-flex h-11 items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-900 hover:bg-slate-100">Edit Enforcement Rules</button>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Global Session Timeout (Min)</span>
                      <input className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400" defaultValue="30" />
                    </label>
                    <label className="space-y-2 text-sm text-slate-700">
                      <span>Password Complexity</span>
                      <select className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                        <option>High (12+ chars, special symbols)</option>
                        <option>Medium (8+ chars)</option>
                        <option>Low (6+ chars)</option>
                      </select>
                    </label>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">API & Integrations</p>
                    <p className="mt-2 text-sm text-slate-500">Manage external infrastructure and payment gateway credentials.</p>
                  </div>
                  <button className="inline-flex h-11 items-center justify-center rounded-3xl bg-slate-950 px-4 text-sm font-semibold text-white hover:bg-slate-800">+ New Integration</button>
                </div>
                <div className="mt-6 space-y-4">
                  {[
                    { name: "Stripe / Flutterwave", description: "Primary payment gateway for subscriptions.", status: "Active", badge: "bg-emerald-100 text-emerald-700" },
                    { name: "AWS S3 / Cloudflare R2", description: "Object storage for clinical imagery and documents.", status: "Connected", badge: "bg-sky-100 text-sky-700" },
                    { name: "Twilio SMS", description: "Appointment reminders and 2FA notifications.", status: "Check Key", badge: "bg-rose-100 text-rose-700" },
                  ].map((integration) => (
                    <div key={integration.name} className="flex flex-col gap-3 rounded-[28px] border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="font-semibold text-slate-950">{integration.name}</p>
                          <p className="text-sm text-slate-500">{integration.description}</p>
                        </div>
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${integration.badge}`}>{integration.status}</span>
                      </div>
                      <button className="self-start rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">Configure</button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-semibold text-slate-900">Backup & Restore</p>
                <p className="mt-2 text-sm text-slate-500">Automated system snapshots and point-in-time recovery.</p>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="rounded-[28px] border border-slate-200 bg-slate-50 p-4">
                    <p className="text-sm font-semibold text-slate-900">Last Successful Backup</p>
                    <p className="mt-2 text-sm text-slate-500">Today at 02:00 AM (East Africa Time)</p>
                  </div>
                  <button className="h-full rounded-[28px] bg-slate-950 px-5 py-4 text-sm font-semibold text-white hover:bg-slate-800">Trigger Manual Backup</button>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Backup Frequency</span>
                    <select className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                      <option>Every 6 Hours</option>
                      <option>Daily</option>
                      <option>Weekly</option>
                    </select>
                  </label>
                  <label className="space-y-2 text-sm text-slate-700">
                    <span>Retention Period</span>
                    <select className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none focus:border-slate-400">
                      <option>30 Days</option>
                      <option>60 Days</option>
                      <option>90 Days</option>
                    </select>
                  </label>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
