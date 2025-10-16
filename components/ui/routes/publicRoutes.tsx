"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import Cookies from "js-cookie";

export default function PublitRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  const token = Cookies.get("token");

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (token && isClient) {
      router.replace("/dashboard/user/profile");
    }
  }, [token, router, isClient]);

  if (token && isClient) return null;

  return (
    <>
      {children}
    </>
  );
}
