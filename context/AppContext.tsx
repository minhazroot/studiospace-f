"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { toast } from "sonner";
import { seedStudios } from "@/lib/data";
import type { Studio, Booking, User } from "@/lib/types";

type AppValue = {
  ready: boolean;
  user: User | null;
  studios: Studio[];
  bookings: Booking[];
  saved: string[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (user: User, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  createStudio: (s: Studio) => Promise<boolean>;
  updateStudio: (s: Studio) => Promise<boolean>;
  deleteStudio: (id: string) => Promise<boolean>;
  createBooking: (b: Booking) => Promise<boolean>;
  cancelBooking: (id: string) => Promise<boolean>;
  toggleSaved: (id: string) => Promise<void>;
};

const Context = createContext<AppValue | null>(null);

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

async function apiFetch(path: string, options: RequestInit = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [studios, setStudios] = useState<Studio[]>(seedStudios);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [meRes, studiosRes] = await Promise.all([
          apiFetch("/auth/me"),
          apiFetch("/studios"),
        ]);

        if (!active) return;

        if (
          studiosRes.ok &&
          Array.isArray(studiosRes.data) &&
          studiosRes.data.length > 0
        ) {
          setStudios(studiosRes.data);
        }

        if (meRes.ok && meRes.data?.user) {
          setUser(meRes.data.user);
          const [bookRes, wishRes] = await Promise.all([
            apiFetch("/bookings"),
            apiFetch("/wishlist"),
          ]);
          if (active) {
            if (bookRes.ok && Array.isArray(bookRes.data))
              setBookings(bookRes.data);
            if (wishRes.ok && Array.isArray(wishRes.data))
              setSaved(wishRes.data);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.error("Session initialization failed:", err);
      } finally {
        if (active) setReady(true);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const res = await apiFetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (res.ok && res.data?.user) {
      setUser(res.data.user);
      const [bookRes, wishRes] = await Promise.all([
        apiFetch("/bookings"),
        apiFetch("/wishlist"),
      ]);
      if (bookRes.ok) setBookings(bookRes.data);
      if (wishRes.ok) setSaved(wishRes.data);
      toast.success("Welcome back to StudioSpace");
      return true;
    }
    toast.error(res.data?.message || "Invalid email or password.");
    return false;
  };

  const register = async (profile: User, password: string) => {
    const res = await apiFetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({
        name: profile.name,
        email: profile.email,
        photo: profile.photo || "",
        password,
      }),
    });
    if (res.ok) {
      toast.success(res.data?.message || "Account registered. Please log in.");
      return true;
    }
    toast.error(res.data?.message || "Registration failed.");
    return false;
  };

  const logout = async () => {
    await apiFetch("/auth/logout", { method: "POST" });
    setUser(null);
    setBookings([]);
    setSaved([]);
    toast.success("You have signed out");
  };

  const createStudio = async (s: Studio) => {
    const {
      id,
      ownerName,
      ownerEmail,
      rating,
      reviews,
      createdAt,
      updatedAt,
      seedId,
      ...payload
    } = s as any;
    const res = await apiFetch("/studios", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStudios((p) => [res.data, ...p]);
      toast.success("Studio listing created");
      return true;
    }
    toast.error(res.data?.message || "Failed to create studio");
    return false;
  };

  const updateStudio = async (s: Studio) => {
    const {
      id,
      ownerName,
      ownerEmail,
      rating,
      reviews,
      createdAt,
      updatedAt,
      seedId,
      ...payload
    } = s as any;
    const res = await apiFetch(`/studios/${id}`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setStudios((p) => p.map((x) => (x.id === id ? res.data : x)));
      toast.success("Studio listing updated");
      return true;
    }
    toast.error(res.data?.message || "Failed to update studio");
    return false;
  };

  const deleteStudio = async (id: string) => {
    const res = await apiFetch(`/studios/${id}`, { method: "DELETE" });
    if (res.ok) {
      setStudios((p) => p.filter((x) => x.id !== id));
      toast.success("Studio listing deleted");
      return true;
    }
    toast.error(res.data?.message || "Failed to delete studio");
    return false;
  };

  const createBooking = async (b: Booking) => {
    const res = await apiFetch("/bookings", {
      method: "POST",
      body: JSON.stringify({
        studioId: b.studioId,
        date: b.date,
        start: b.start,
        end: b.end,
      }),
    });
    if (res.ok) {
      setBookings((p) => [res.data, ...p]);
      toast.success("Booking request submitted");
      return true;
    }
    toast.error(res.data?.message || "Failed to submit booking");
    return false;
  };

  const cancelBooking = async (id: string) => {
    const res = await apiFetch(`/bookings/${id}/cancel`, { method: "PATCH" });
    if (res.ok) {
      setBookings((p) => p.map((x) => (x.id === id ? res.data : x)));
      toast.success("Booking cancelled");
      return true;
    }
    toast.error(res.data?.message || "Failed to cancel booking");
    return false;
  };

  const toggleSaved = async (id: string) => {
    if (!user) {
      toast.info("Log in to save studios");
      return;
    }
    const isAlreadySaved = saved.includes(id);
    const res = await apiFetch(`/wishlist/${id}`, {
      method: isAlreadySaved ? "DELETE" : "PUT",
    });
    if (res.ok) {
      setSaved((p) =>
        isAlreadySaved ? p.filter((x) => x !== id) : [...p, id],
      );
      toast.success(
        isAlreadySaved
          ? "Removed from saved studios"
          : "Added to saved studios",
      );
    }
  };

  return (
    <Context.Provider
      value={{
        ready,
        user,
        studios,
        bookings,
        saved,
        login,
        register,
        logout,
        createStudio,
        updateStudio,
        deleteStudio,
        createBooking,
        cancelBooking,
        toggleSaved,
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("useApp requires AppProvider");
  return ctx;
}
