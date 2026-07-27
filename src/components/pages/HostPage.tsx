"use client";

import { useState } from "react";
import { Check, ChevronRight, Upload, MapPin, Calendar } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";

const steps = ["Details", "Location", "Schedule", "Publish"];

export function HostPage() {
  const [step, setStep] = useState(0);
  return (
    <div className="min-h-screen bg-black">
      <div className="px-4">
        <Nav />
      </div>
      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="text-xs font-medium uppercase tracking-widest text-muted">
          Host
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">
          Create a new event
        </h1>
        <p className="mt-2 text-secondary">
          Takes about 90 seconds. You can edit anything later.
        </p>

        {/* Stepper */}
        <div className="mt-10 flex items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-2">
              <button
                onClick={() => setStep(i)}
                className={`flex h-7 w-7 items-center justify-center rounded-full border text-xs transition-colors ${
                  i <= step
                    ? "border-white bg-white text-black"
                    : "border-[#222] bg-black text-muted"
                }`}
              >
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </button>
              <span
                className={`text-sm ${i === step ? "text-white" : "text-muted"}`}
              >
                {s}
              </span>
              {i < steps.length - 1 && (
                <div className="mx-2 h-px flex-1 bg-[#222]" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-[#222] bg-[#0a0a0a] p-6 md:p-8">
          {step === 0 && <Details />}
          {step === 1 && <Location />}
          {step === 2 && <Schedule />}
          {step === 3 && <Publish />}
          <div className="mt-8 flex justify-between border-t border-[#222] pt-6">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              className="rounded-xl border border-[#222] bg-black px-4 py-2 text-sm hover:bg-hover"
            >
              Back
            </button>
            <button
              onClick={() => setStep(Math.min(3, step + 1))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-medium text-black"
            >
              {step === 3 ? "Publish event" : "Continue"}{" "}
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 text-xs font-medium text-secondary">{label}</div>
      {children}
    </label>
  );
}
const inputClass =
  "w-full rounded-xl border border-[#222] bg-black px-3 py-2.5 text-sm outline-none placeholder:text-muted focus:border-[#333]";

function Details() {
  return (
    <div className="space-y-5">
      <Field label="Meeting title">
        <input
          className={inputClass}
          placeholder="React Server Components Deep Dive"
        />
      </Field>
      <Field label="Description">
        <textarea
          rows={4}
          className={inputClass}
          placeholder="What will attendees learn?"
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Technology">
          <input className={inputClass} placeholder="React, Next.js" />
        </Field>
        <Field label="Maximum attendees">
          <input className={inputClass} type="number" defaultValue={80} />
        </Field>
      </div>
      <Field label="Meeting type">
        <div className="flex gap-2">
          {["Offline", "Online", "Hybrid"].map((t, i) => (
            <button
              key={t}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm ${i === 0 ? "border-white bg-white text-black" : "border-[#222] bg-black text-secondary hover:bg-hover"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </Field>
    </div>
  );
}

function Location() {
  return (
    <div className="space-y-5">
      <Field label="Search address">
        <input
          className={inputClass}
          placeholder="123 Market St, San Francisco"
        />
      </Field>
      <div className="relative h-64 overflow-hidden rounded-xl border border-[#222] bg-black">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <MapPin className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 text-white" />
        <div className="absolute bottom-3 left-3 rounded-lg glass px-2.5 py-1.5 text-xs text-secondary">
          Drag to reposition pin
        </div>
      </div>
      <Field label="Venue name">
        <input className={inputClass} placeholder="GitHub HQ" />
      </Field>
    </div>
  );
}

function Schedule() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Date">
        <input className={inputClass} type="date" />
      </Field>
      <Field label="Start time">
        <input className={inputClass} type="time" />
      </Field>
      <Field label="Duration (hours)">
        <input className={inputClass} type="number" defaultValue={2} />
      </Field>
      <Field label="Registration deadline">
        <input className={inputClass} type="datetime-local" />
      </Field>
    </div>
  );
}

function Publish() {
  return (
    <div className="space-y-5">
      <Field label="Cover image">
        <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-[#333] bg-black text-sm text-muted">
          <div className="flex items-center gap-2">
            <Upload className="h-4 w-4" /> Drop your banner here (16:9
            recommended)
          </div>
        </div>
      </Field>
      <Field label="Requirements">
        <input
          className={inputClass}
          placeholder="Laptop, intermediate JS experience"
        />
      </Field>
      <Field label="Ticket">
        <div className="flex gap-2">
          {["Free", "Paid"].map((t, i) => (
            <button
              key={t}
              className={`flex-1 rounded-xl border px-3 py-2 text-sm ${i === 0 ? "border-white bg-white text-black" : "border-[#222] bg-black text-secondary"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </Field>
      <div className="rounded-xl border border-[#222] bg-black p-4 text-sm text-secondary">
        <div className="flex items-center gap-2 text-white">
          <Calendar className="h-4 w-4" /> Ready to publish
        </div>
        <div className="mt-1 text-muted">
          Your event will go live instantly and appear on the map.
        </div>
      </div>
    </div>
  );
}
