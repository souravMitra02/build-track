
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { connection } from "next/server";

import Sidebar from "@/components/layout/sidebar";
import Header from "@/components/layout/header";
import { getAuthUser } from "@/lib/auth";

async function AuthenticatedDashboard({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();

  const user = await getAuthUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Sidebar />

      <div className="min-h-screen lg:pl-64">
        <Header />

        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Suspense fallback={<div className="p-6">Loading dashboard...</div>}>
      <AuthenticatedDashboard>
        {children}
      </AuthenticatedDashboard>
    </Suspense>
  );
}
