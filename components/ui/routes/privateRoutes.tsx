"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { useAuthStore } from "@/store/authStore";
import Cookies from "js-cookie";
import useGetUserPermission from "@/hooks/useGetPermissions";

export default function PrivateRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const token = Cookies.get("token");
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  const { admin, permissions, setPermissions } = useAuthStore((state) => state);

  const roleId = admin?.role._id || "";

  const userPermissions = useGetUserPermission(roleId);


  useEffect(() => {
    if (!permissions && userPermissions) {
      // setPermissions(userPermissions);
    }
    setIsClient(true);
  }, [permissions, userPermissions, setPermissions]);

  useEffect(() => {
    if (!token && isClient) {
      router.replace("/login");
    }
  }, [token, router, isClient]);

  if (!token && isClient) return null;

  return (
    <>
      {children}
    </>
  );
}
