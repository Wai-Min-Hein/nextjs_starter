"use client";

import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import Cookies from "js-cookie";

const Home = () => {
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const token = Cookies.get("token");

    if (!token) {
      router.replace("/login");
    } else {
      router.replace("/dashboard/admin/profile");
    }

    setIsCheckingAuth(false);
  }, [router]);

  if (isCheckingAuth) return null;

  return null;
};

export default Home;
