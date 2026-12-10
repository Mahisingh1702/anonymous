"use client";
import Link from "next/link";
import { signOut, useSession } from "next-auth/react";
import { User } from "next-auth"; //having session data
import { Button } from "@base-ui/react/button";
import {
  Footprints,
  LayoutDashboard,
  LogIn,
  LogOut,
  UserPlus,
  UserRound,
} from "lucide-react";

const Navbar = () => {
  //is session is active;
  const { data: session, status } = useSession();
  //we can extract the data from the user's session
  const user: User = session?.user as User;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 px-5 md:px-8">
      <div className="mx-auto flex h-[76px] w-full max-w-7xl items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Footprints className="h-5 w-5" />
          </span>

          <span className="text-2xl font-extrabold tracking-tight text-slate-900">
            Phantom<span className="text-indigo-600">.</span>
          </span>
        </Link>

        {/* Navigation Actions */}
        <div className="flex items-center gap-3">
          {status === "loading" ? (
            <div className="h-10 w-24 animate-pulse rounded-full bg-slate-100" />
          ) : session ? (
            <>
              {/* Welcome User */}
              <div className="hidden items-center gap-2 rounded-full   bg-slate-50 px-4 py-2 sm:flex">
                <UserRound className="h-4 w-4 text-indigo-600" />

                <span className="max-w-36 truncate text-sm font-medium text-slate-600">
                  Welcome, {user?.username || user?.email}
                </span>
              </div>

              {/* Dashboard */}
              <Link href="/dashboard">
                <Button className="flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-400 hover:bg-indigo-200 hover:text-indigo-600">
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
              </Link>

              {/* Logout */}
              <Button
                onClick={() => signOut({ callbackUrl: "/sign-in" })}
                className="flex h-11 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </>
          ) : (
            <>
              {/* Login */}
              <Link href="/sign-in">
                <Button className="flex h-11 items-center gap-2 rounded-full  bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600">
                  <LogIn className="h-4 w-4" />
                  Login
                </Button>
              </Link>

              {/* Sign Up */}
              <Link href="/sign-up">
                <Button className="flex h-11 items-center gap-2 rounded-full  bg-white px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600">
                  <UserPlus className="h-4 w-4" />
                  Sign Up
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
