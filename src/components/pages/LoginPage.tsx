"use client";

import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Github, Mail } from "lucide-react";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto flex max-w-md flex-col items-center px-6 py-24">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-black">
          <span className="text-base font-bold">D</span>
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-secondary">
          Sign in to your DevMet account.
        </p>

        <div className="mt-10 w-full space-y-3">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 text-sm hover:bg-hover">
            <Github className="h-4 w-4" /> Continue with GitHub
          </button>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#222] bg-[#0a0a0a] py-2.5 text-sm hover:bg-hover">
            Continue with Google
          </button>
          <div className="flex items-center gap-3 py-2 text-xs text-muted">
            <div className="h-px flex-1 bg-[#222]" /> or{" "}
            <div className="h-px flex-1 bg-[#222]" />
          </div>
          <input
            placeholder="you@developer.com"
            className="w-full rounded-xl border border-[#222] bg-[#0a0a0a] px-3 py-2.5 text-sm outline-none placeholder:text-muted focus:border-[#333]"
          />
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-sm font-medium text-black">
            <Mail className="h-4 w-4" /> Send magic link
          </button>
        </div>
        <p className="mt-8 text-xs text-muted">
          New here?{" "}
          <Link href="/host" className="text-white hover:underline">
            Create an account
          </Link>
        </p>
      </div>
      <Footer />
    </div>
  );
}
