"use client";

import { Toaster } from "react-hot-toast";

import PublitRoute from "@/components/ui/routes/publicRoutes";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PublitRoute>
      <Toaster />
      {children}
    </PublitRoute>
  );
}
