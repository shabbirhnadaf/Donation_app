"use client";

import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false }); // ✅ logout without auto-navigation
    router.push("/login");              // ✅ manual redirect
  };

  return (
    <button onClick={handleLogout} className="inline-flex items-center w-full p-2 hover:bg-gray-700 hover:rounded">
      Logout
    </button>
  );
}
