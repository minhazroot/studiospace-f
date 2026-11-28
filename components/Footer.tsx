"use client";
import Link from "next/link";
import { Instagram, Linkedin, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { FormEvent } from "react";
import { Logo } from "./Header";
export default function Footer() {
  const subscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.info(
      "Newsletter signup will be available when the backend is connected.",
    );
    (e.target as HTMLFormElement).reset();
  };
  return (
    <footer className="bg-[#1c261d] text-white">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-7 text-[#adb8a8]">
            An inspiring place to find the right space for your next big idea.
            Made for creators, by creators.
          </p>
          <div className="mt-6 flex gap-4 text-[#d4dccf]">
            <a
              aria-label="Instagram"
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              <Instagram size={19} />
            </a>
            <a
              aria-label="LinkedIn"
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={19} />
            </a>
            <a
              aria-label="X"
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="text-xl leading-none font-bold"
            >
              𝕏
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#adb8a8]">
            <Link href="/studios">All studios</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/about">About us</Link>
            <Link href="/add-studio">List your space</Link>
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Popular spaces</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-[#adb8a8]">
            {[
              "Photo Studio",
              "Film Stage",
              "Podcast Lounge",
              "Music Suite",
            ].map((c) => (
              <Link key={c} href={`/studios?category=${encodeURIComponent(c)}`}>
                {c}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-semibold">Get inspired, weekly.</h3>
          <p className="mt-4 text-sm leading-6 text-[#adb8a8]">
            Creative insights and beautiful spaces delivered to your inbox.
          </p>
          <form
            onSubmit={subscribe}
            className="mt-5 flex rounded-full bg-white/10 p-1"
          >
            <input
              required
              type="email"
              placeholder="Email address"
              aria-label="Newsletter email"
              className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-white/50"
            />
            <button
              aria-label="Subscribe"
              type="submit"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#d6f47d] text-[#20231f]"
            >
              <ArrowUpRight size={20} />
            </button>
          </form>
        </div>
      </div>
      <div className="container-page flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-xs text-[#a9b3a3] sm:flex-row">
        <p>© {new Date().getFullYear()} StudioSpace. All rights reserved.</p>
        <p>
          Terms & conditions · Privacy policy · Built for the creative community
        </p>
      </div>
    </footer>
  );
}
