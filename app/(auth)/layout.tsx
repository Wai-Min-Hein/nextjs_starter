"use client";

import { Toaster } from "react-hot-toast";

import PublicRoute from "@/components/ui/routes/publicRoutes";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublicRoute>
      <Toaster />
      {children}
    </PublicRoute>
  );
}
