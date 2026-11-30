
"use client";

import {
  FolderKanban,
  HardHat,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  CheckCircle2,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const statistics = [
  {
    title: "Total Projects",
    value: "24",
    change: "+12.5%",
    description: "Compared to last month",
    icon: FolderKanban,
    positive: true,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Active Projects",
    value: "18",
    change: "+8.2%",
    description: "Currently in progress",
    icon: HardHat,
    positive: true,
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    title: "Total Expenses",
    value: "৳45.8L",
    change: "+5.4%",
    description: "Compared to last month",
    icon: Wallet,
    positive: false,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-600",
  },
  {
    title: "Completed Projects",
    value: "06",
    change: "+2.5%",
    description: "Successfully completed",
    icon: CheckCircle2,
    positive: true,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
];

const projects = [
  {
    name: "Modern City Tower",
    location: "Dhaka, Bangladesh",
    manager: "Rahim Ahmed",
    progress: 75,
    status: "On Track",
    color: "bg-blue-600",
  },
  {
    name: "Green Valley Residency",
    location: "Chattogram, Bangladesh",
    manager: "Karim Hasan",
    progress: 45,
    status: "In Progress",
    color: "bg-purple-600",
  },
  {
    name: "Metro Commercial Complex",
    location: "Dhaka, Bangladesh",
    manager: "Sabbir Hossain",
    progress: 90,
    status: "On Track",
    color: "bg-green-600",
  },
  {
    name: "River View Apartments",
    location: "Barishal, Bangladesh",
    manager: "Arif Rahman",
    progress: 30,
    status: "Delayed",
    color: "bg-orange-500",
  },
];

const expenseData = [
  { month: "Jan", expense: 35 },
  { month: "Feb", expense: 48 },
  { month: "Mar", expense: 40 },
  { month: "Apr", expense: 65 },
  { month: "May", expense: 52 },
  { month: "Jun", expense: 75 },
];

const activities = [
  {
    title: "New project created",
    detail: "Modern City Tower was added",
    time: "10 minutes ago",
    icon: FolderKanban,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Task completed",
    detail: "Foundation work completed",
    time: "1 hour ago",
    icon: CheckCircle2,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Expense recorded",
    detail: "৳85,000 expense added",
    time: "3 hours ago",
    icon: Wallet,
    color: "bg-orange-100 text-orange-600",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your construction projects and activities.
          </p>
        </div>

        <div className="text-sm text-slate-500">
          Workspace / Dashboard
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map((stat) => {
          const Icon = stat.icon;
          const ChangeIcon = stat.positive
            ? ArrowUpRight
            : ArrowDownRight;

          return (
            <div
              key={stat.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-lg p-3 ${stat.iconBg}`}>
                  <Icon size={22} className={stat.iconColor} />
                </div>

                <span
                  className={`flex items-center text-xs font-semibold ${
                    stat.positive ? "text-green-600" : "text-red-600"
                  }`}
                >
                  <ChangeIcon size={15} />
                  {stat.change}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm text-slate-500">
                  {stat.title}
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  {stat.value}
                </h2>
                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts and Activities */}
      <div className="grid gap-6 xl:grid-cols-3">

        {/* Expense Chart */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-slate-900">
                Monthly Expenses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Construction expense overview
              </p>
            </div>

            <span className="rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-600">
              Last 6 months
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={expenseData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `${value}L`}
                />
                <Tooltip
                  formatter={(value) => [`৳${value} Lakh`, "Expense"]}
                />
                <Bar
                  dataKey="expense"
                  fill="#2563EB"
                  radius={[5, 5, 0, 0]}
                  barSize={35}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">
            Recent Activities
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Latest project updates
          </p>

          <div className="mt-6 space-y-6">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div
                  key={activity.title}
                  className="flex gap-3"
                >
                  <div className={`h-fit rounded-lg p-2 ${activity.color}`}>
                    <Icon size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {activity.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {activity.detail}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                      {activity.time}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Projects Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-900">
              Recent Projects
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track your ongoing construction projects
            </p>
          </div>

          <a
            href="/projects"
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View All
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Project Name</th>
                <th className="px-6 py-4 font-semibold">Project Manager</th>
                <th className="px-6 py-4 font-semibold">Progress</th>
                <th className="px-6 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => (
                <tr
                  key={project.name}
                  className="hover:bg-slate-50"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {project.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {project.location}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {project.manager}
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${project.color}`}
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-slate-600">
                        {project.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        project.status === "On Track"
                          ? "bg-green-50 text-green-700"
                          : project.status === "Delayed"
                            ? "bg-red-50 text-red-700"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="flex items-center gap-2 text-xs text-slate-400">
        <Clock3 size={14} />
        Dashboard preview uses sample data.
      </p>
    </div>
  );
}
