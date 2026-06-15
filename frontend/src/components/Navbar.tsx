"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { usePathname, useRouter } from "next/navigation";

export function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Pick the right dashboard for the logged-in role.
  const dashboardHref =
    user?.role === "admin"
      ? "/dashboard/admin"
      : user?.role === "doctor"
      ? "/dashboard/doctor"
      : "/dashboard/patient";

  function handleLogout() {
    logout();
    router.push("/");
  }

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`text-sm font-medium transition hover:text-teal ${
        pathname === href ? "text-teal" : "text-ink/70"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-sand/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          {/* Simple mark: a cross inside a soft square */}
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-white">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 5v14M5 12h14"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-display text-lg font-extrabold text-ink">
            MediCare<span className="text-teal"> Plus</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLink("/doctors", "Find a doctor")}
          {navLink("/services", "Services")}
          {user && navLink("/appointments", "Appointments")}
          {user && navLink(dashboardHref, "Dashboard")}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden text-sm text-ink/60 sm:inline">
                {user.name.split(" ")[0]}
              </span>
              <button onClick={handleLogout} className="btn-ghost py-2">
                Log out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="btn-ghost py-2">
                Log in
              </Link>
              <Link href="/register" className="btn-primary py-2">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
