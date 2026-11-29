"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Aperture, Eye, EyeOff } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { toast } from "sonner";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const params = useSearchParams();
  const { login, register } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photo, setPhoto] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const isRegister = mode === "register";
  const valid = /(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(password);

  // Google OAuth ফেইল হয়ে ফিরলে এরর মেসেজ দেখাবে
  useEffect(() => {
    const error = params.get("error");
    if (error === "google_auth_failed") {
      toast.error("Google sign-in failed. Please try again.");
    }
  }, [params]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (isRegister) {
      if (
        await register(
          {
            name: name.trim(),
            email: email.trim().toLowerCase(),
            photo: photo.trim(),
          },
          password,
        )
      ) {
        router.push("/login");
      }
    } else {
      if (await login(email.trim().toLowerCase(), password)) {
        const r = params.get("redirect");
        router.push(r && r.startsWith("/") && !r.startsWith("//") ? r : "/");
      }
    }
  };

  const handleGoogleLogin = () => {
    setGoogleLoading(true);
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    window.location.href = `${apiBase}/auth/google`;
  };

  return (
    <section className="grid min-h-[720px] lg:grid-cols-2">
      <div
        className="relative hidden min-h-full bg-cover bg-center lg:flex"
        style={{
          backgroundImage:
            "linear-gradient(0deg,rgba(25,39,27,.85),rgba(25,39,27,.1)),url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=90')",
        }}
      >
        <div className="mt-auto max-w-xl p-16 text-white">
          <Aperture size={45} className="text-[#d6f47d]" />
          <h2 className="mt-8 text-5xl font-semibold tracking-[-.06em]">
            Where every creative journey begins.
          </h2>
          <p className="mt-5 text-lg leading-8 text-[#e0e9da]">
            Join the community turning inspiring spaces into extraordinary work.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center px-6 py-16 sm:px-12">
        <div className="w-full max-w-[450px]">
          <p className="eyebrow">
            {isRegister
              ? "Join the creative community"
              : "Welcome back, creator"}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-[-.055em]">
            {isRegister ? "Create your account" : "Log in to StudioSpace"}
          </h1>
          <p className="mt-3 muted">
            {isRegister
              ? "A better place to make your ideas happen."
              : "Your next creative session is just a few clicks away."}
          </p>

          <form onSubmit={submit} className="mt-9 space-y-5">
            {isRegister && (
              <div>
                <label className="field-label" htmlFor="full-name">
                  Full name
                </label>
                <input
                  className="input"
                  id="full-name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>
            )}

            <div>
              <label className="field-label" htmlFor="auth-email">
                Email address
              </label>
              <input
                className="input"
                id="auth-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            {isRegister && (
              <div>
                <label className="field-label" htmlFor="photo-url">
                  Photo URL (optional)
                </label>
                <input
                  className="input"
                  id="photo-url"
                  type="url"
                  value={photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  placeholder="https://example.com/photo.jpg"
                />
              </div>
            )}

            <div>
              <div className="flex items-center justify-between">
                <label className="field-label" htmlFor="auth-password">
                  Password
                </label>
                {!isRegister && (
                  <span
                    className="text-xs muted"
                    title="Forgot password is intentionally disabled for examiner testing"
                  >
                    Forgot password (not enabled)
                  </span>
                )}
              </div>
              <div className="relative">
                <input
                  className="input pr-12"
                  id="auth-password"
                  required
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  className="absolute right-4 top-3.5 muted"
                  aria-label={show ? "Hide password" : "Show password"}
                >
                  {show ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {isRegister && password && (
                <div className="mt-2 space-y-1 text-xs">
                  <p
                    className={
                      /[A-Z]/.test(password) ? "text-green-600" : "text-red-500"
                    }
                  >
                    ✓ At least one uppercase letter
                  </p>
                  <p
                    className={
                      /[a-z]/.test(password) ? "text-green-600" : "text-red-500"
                    }
                  >
                    ✓ At least one lowercase letter
                  </p>
                  <p
                    className={
                      password.length >= 6 ? "text-green-600" : "text-red-500"
                    }
                  >
                    ✓ At least 6 characters
                  </p>
                </div>
              )}
            </div>

            <button className="btn-dark w-full" disabled={isRegister && !valid}>
              {isRegister ? "Create account" : "Log in"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-xs muted">
            <span className="h-px flex-1 bg-[#dde0d8] dark:bg-[#455047]" />
            or continue with
            <span className="h-px flex-1 bg-[#dde0d8] dark:bg-[#455047]" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading}
            className="btn-outline w-full"
          >
            <span className="font-extrabold text-[#4285f4]">G</span>
            {googleLoading
              ? "Redirecting to Google..."
              : "Continue with Google"}
          </button>

          <p className="mt-8 text-center text-sm muted">
            {isRegister ? "Already have an account?" : "New to StudioSpace?"}{" "}
            <Link
              className="font-bold text-[#67814e] dark:text-[#d6f47d]"
              href={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Log in" : "Create an account"}
            </Link>
          </p>

          {!isRegister && (
            <div className="mt-7 rounded-2xl border border-[#c9d9b8] bg-[#edf3e5] p-4 text-sm text-[#3a5233] dark:border-[#405c42] dark:bg-[#253728] dark:text-[#d6f47d]">
              <strong>Frontend demo login</strong>
              <p className="mt-1">demo@studiospace.com / Demo123</p>
              <p>host@studiospace.com / Host123</p>
              <p className="mt-2 text-xs opacity-75">
                Demo only: no real authentication or credential storage.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
