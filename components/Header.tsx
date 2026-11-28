"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Aperture,
  ChevronDown,
  Menu,
  X,
  LayoutDashboard,
  CalendarDays,
  PlusCircle,
  LogOut,
  Clapperboard,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import ThemeToggle from "./ThemeToggle";
const nav = [
  ["/", "Home"],
  ["/studios", "Explore Studios"],
  ["/how-it-works", "How It Works"],
  ["/about", "About Us"],
];
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-[-.055em] ${light ? "text-white" : ""}`}
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#d6f47d] text-[#243027]">
        <Aperture size={24} strokeWidth={2.3} />
      </span>
      Studio<span className="-ml-2 text-[#8ba768]">Space</span>
    </Link>
  );
}
export default function Header() {
  const path = usePathname(),
    router = useRouter(),
    { user, logout } = useApp();
  const [open, setOpen] = useState(false),
    [profile, setProfile] = useState(false);
  useEffect(() => {
    setOpen(false);
    setProfile(false);
  }, [path]);
  const privateNav = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/add-studio", "Add New Studio", PlusCircle],
    ["/my-listings", "My Studio Listings", Clapperboard],
    ["/my-bookings", "My Bookings", CalendarDays],
  ] as const;
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#f8f7f3]/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#151916]/95">
      <div className="container-page flex h-[76px] items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-semibold transition hover:text-[#6d8652] ${path === href ? "text-[#617b44] dark:text-[#cce88f]" : "muted"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          {user ? (
            <div className="relative">
              <button
                onClick={() => setProfile((x) => !x)}
                aria-expanded={profile}
                className="flex items-center gap-2 rounded-full border soft-border py-1 pl-1 pr-3"
              >
                <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-[#d6f47d] font-bold text-[#26311f]">
                  {user.photo ? (
                    <img
                      src={user.photo}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.name.charAt(0)
                  )}
                </span>
                <span className="hidden max-w-[100px] truncate text-sm font-semibold sm:block">
                  {user.name}
                </span>
                <ChevronDown size={15} />
              </button>
              {profile && (
                <div className="surface absolute right-0 top-14 w-60 rounded-2xl border soft-border p-2 shadow-2xl">
                  <p className="truncate px-3 py-2 text-xs muted">
                    {user.email}
                  </p>
                  {privateNav.map(([href, label, Icon]) => (
                    <Link
                      href={href}
                      key={href}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm hover:bg-[#edf1e5] dark:hover:bg-white/10"
                    >
                      <Icon size={17} />
                      {label}
                    </Link>
                  ))}
                  <button
                    onClick={() => {
                      logout();
                      router.push("/");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-red-500 hover:bg-red-500/10"
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="hidden text-sm font-bold sm:block">
                Log in
              </Link>
              <Link
                href="/register"
                className="btn-dark hidden !px-5 !py-2.5 text-sm sm:inline-flex"
              >
                Get started
              </Link>
            </>
          )}
          <button
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border soft-border p-2.5 lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="surface container-page flex flex-col gap-1 border-t soft-border py-4 lg:hidden">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg px-3 py-3 text-sm font-semibold hover:bg-black/5"
            >
              {label}
            </Link>
          ))}
          {!user && (
            <div className="flex gap-3 pt-2">
              <Link href="/login" className="btn-outline flex-1">
                Log in
              </Link>
              <Link href="/register" className="btn-dark flex-1">
                Register
              </Link>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
  