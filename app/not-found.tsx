"use client";

import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

const NotFound = () => {
  const router = useRouter();
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-2xl mb-4">Oops! Page not found.</p>
        <p className="text-lg mb-6">
          The page you’re looking for might have been moved or deleted.
        </p>
        <Button onClick={() => router.push("/dashboard/admin/profile")}>
          Go back to the homepage
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
