"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(
    () =>
      setDark(
        localStorage.getItem("ss-theme") === "dark" ||
          (!localStorage.getItem("ss-theme") &&
            window.matchMedia("(prefers-color-scheme: dark)").matches),
      ),
    [],
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    if (document.documentElement.dataset.themeReady)
      localStorage.setItem("ss-theme", dark ? "dark" : "light");
    document.documentElement.dataset.themeReady = "true";
  }, [dark]);
  return (
    <button
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title="Toggle theme"
      onClick={() => setDark((v) => !v)}
      className="rounded-full border soft-border p-2.5 hover:bg-black/5 dark:hover:bg-white/10"
    >
      {dark ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
}
