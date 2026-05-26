import {
  ArrowRightIcon,
  BellAlertIcon,
  BuildingOffice2Icon,
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  FolderIcon,
  NewspaperIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';

const stats = [
  {
    label: 'Active Projects',
    value: '24',
    change: '+12% this month',
    icon: FolderIcon,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    label: 'News Updates',
    value: '18',
    change: '3 published today',
    icon: NewspaperIcon,
    accent: 'bg-sky-50 text-sky-700',
  },
  {
    label: 'Messages',
    value: '9',
    change: '4 unread',
    icon: ChatBubbleLeftRightIcon,
    accent: 'bg-amber-50 text-amber-700',
  },
  {
    label: 'Services',
    value: '6',
    change: 'All systems normal',
    icon: ShieldCheckIcon,
    accent: 'bg-violet-50 text-violet-700',
  },
];

const latestUpdates = [
  {
    title: 'Road maintenance update',
    detail: 'Status report published for the Nyeri–Kutus corridor works.',
  },
  {
    title: 'Public notice issued',
    detail: 'A new county notice has been posted for community feedback.',
  },
  {
    title: 'Governor’s office briefing',
    detail: 'Latest briefing shared with department heads and staff.',
  },
];

const quickActions = [
  {
    title: 'Manage projects',
    description: 'Review active county initiatives and track progress.',
    href: '/dashboard/invoices',
    icon: BuildingOffice2Icon,
  },
  {
    title: 'Review messages',
    description: 'Read and respond to citizen inquiries and service requests.',
    href: '/dashboard/customers',
    icon: ChatBubbleLeftRightIcon,
  },
  {
    title: 'Publish news',
    description: 'Share updates, announcements, and important notices.',
    href: '/dashboard',
    icon: DocumentTextIcon,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 md:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <section className="rounded-[28px] bg-white px-6 py-8 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Kirinyaga County Dashboard
              </p>
              <h1 className="mt-3 text-2xl font-semibold text-slate-900 md:text-3xl">
                Welcome back, Admin
              </h1>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Monitor county projects, review public updates, and keep your team aligned with the latest operational insights.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard/invoices"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                Open reports
                <ArrowRightIcon className="w-4" />
              </Link>
              <Link
                href="/dashboard/customers"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-200"
              >
                View messages
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-[24px] bg-white px-5 py-5 shadow-[0_16px_40px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-slate-900">{stat.value}</p>
                  </div>
                  <div className={`rounded-2xl p-3 ${stat.accent}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-500">{stat.change}</p>
              </div>
            );
          })}
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.3fr,1fr]">
          <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
                  Latest updates
                </p>
                <h2 className="mt-2 text-xl font-semibold text-slate-900">
                  Staff and public updates
                </h2>
              </div>
              <BellAlertIcon className="h-6 w-6 text-emerald-700" />
            </div>
            <div className="mt-6 space-y-4">
              {latestUpdates.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-slate-50 px-4 py-4"
                >
                  <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white px-6 py-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.18)] ring-1 ring-slate-200 md:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
              Quick actions
            </p>
            <div className="mt-6 space-y-4">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="block rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 transition-colors hover:border-emerald-200 hover:bg-emerald-50"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl bg-white p-2 text-emerald-700 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{action.title}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-600">
                          {action.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}