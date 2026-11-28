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
  logout: () => void;
  createStudio: (s: Studio) => void;
  updateStudio: (s: Studio) => void;
  deleteStudio: (id: string) => void;
  createBooking: (b: Booking) => void;
  cancelBooking: (id: string) => void;
  toggleSaved: (id: string) => void;
};
const Context = createContext<AppValue | null>(null);
const get = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
type DemoRegistration = { profile: User; passwordDigest: string };
const digest = async (password: string) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode("studiospace-frontend-demo:" + password),
      ),
    ),
  )
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("");
export function AppProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false),
    [user, setUser] = useState<User | null>(null),
    [studios, setStudios] = useState<Studio[]>(seedStudios),
    [bookings, setBookings] = useState<Booking[]>([]),
    [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    setUser(get("ss-user", null));
    setStudios(get("ss-studios", seedStudios));
    setBookings(get("ss-bookings", []));
    setSaved(get("ss-saved", []));
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-user", JSON.stringify(user));
  }, [user, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-studios", JSON.stringify(studios));
  }, [studios, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-bookings", JSON.stringify(bookings));
  }, [bookings, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("ss-saved", JSON.stringify(saved));
  }, [saved, ready]);
  const login = async (email: string, password: string) => {
    const registered = get<DemoRegistration[]>("ss-registrations", []);
    const valid =
      (email === "demo@studiospace.com" && password === "Demo123") ||
      (email === "host@studiospace.com" && password === "Host123");
    const match = registered.find((u) => u.profile.email === email);
    if (valid || (match && match.passwordDigest === (await digest(password)))) {
      setUser(
        match && !valid
          ? match.profile
          : {
              name: email.startsWith("host") ? "Studio Host" : "Alex Morgan",
              email,
            },
      );
      toast.success("Welcome back to StudioSpace");
      return true;
    }
    toast.error("Invalid email or password.");
    return false;
  };
  const register = async (profile: User, password: string) => {
    if (!/(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password)) {
      toast.error(
        "Password must have uppercase, lowercase, and 6+ characters.",
      );
      return false;
    }
    const all = get<DemoRegistration[]>("ss-registrations", []);
    if (
      all.some((u) => u.profile.email === profile.email) ||
      ["demo@studiospace.com", "host@studiospace.com"].includes(profile.email)
    ) {
      toast.error("This email has already been registered.");
      return false;
    }
    localStorage.setItem(
      "ss-registrations",
      JSON.stringify([
        ...all,
        { profile, passwordDigest: await digest(password) },
      ]),
    );
    toast.success("Account registered. Please log in.");
    return true;
  };
  const logout = () => {
    setUser(null);
    toast.success("You have signed out");
  };
  const createStudio = (s: Studio) => {
    setStudios((p) => [s, ...p]);
    toast.success("Studio listing created");
  };
  const updateStudio = (s: Studio) => {
    setStudios((p) => p.map((x) => (x.id === s.id ? s : x)));
    toast.success("Studio listing updated");
  };
  const deleteStudio = (id: string) => {
    setStudios((p) => p.filter((x) => x.id !== id));
    toast.success("Studio listing deleted");
  };
  const createBooking = (b: Booking) => {
    setBookings((p) => [b, ...p]);
    toast.success("Booking request submitted");
  };
  const cancelBooking = (id: string) => {
    setBookings((p) =>
      p.map((x) =>
        x.id === id && x.status === "Pending"
          ? { ...x, status: "Cancelled" }
          : x,
      ),
    );
    toast.success("Booking cancelled");
  };
  const toggleSaved = (id: string) => {
    if (!user) {
      toast.info("Log in to save studios");
      return;
    }
    setSaved((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
    toast.success(
      saved.includes(id)
        ? "Removed from saved studios"
        : "Added to saved studios",
    );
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
