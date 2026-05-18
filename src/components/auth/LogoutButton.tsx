"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function LogoutButton() {
  return (
    <button 
      onClick={() => signOut({ callbackUrl: '/' })}
      className="w-full flex items-center gap-3 px-4 py-3 text-red-600/80 hover:bg-red-50 hover:text-red-600 font-medium rounded-xl transition-colors mt-4"
    >
      <LogOut size={18} /> Log Out
    </button>
  );
}
