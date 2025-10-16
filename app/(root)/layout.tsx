"use client";
import { Toaster } from "react-hot-toast";

import PrivateRoute from "@/components/ui/routes/privateRoutes";
import SideBar from "@/components/sideBar";
import TopBar from "@/components/topBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <PrivateRoute>
      <div className="dashboard-container">
        <main className="bg-main-bg flex items-start justify-start">
          <Toaster />
          <SideBar />
          <section className="relative w-5/6 flex-1">
            <TopBar />
            {children}
          </section>
        </main>
      </div>
    </PrivateRoute>
  );
}
