"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const CATEGORIES = [
  "Cardiology",
  "Pediatrics",
  "Radiology",
  "Dermatology",
  "General Medicine",
  "Emergency",
];

export default function HomePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function search(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/doctors?q=${encodeURIComponent(q)}` : "/doctors");
  }

  return (
    <div>
      {/* Hero: the page's one job is to get a patient to the right doctor,
          so the search box is the hero, not a stock photo. */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-teal-soft blur-2xl" />
        <div className="mx-auto max-w-6xl px-5 pb-16 pt-16 sm:pt-24">
          <span className="badge">Trusted care, on your schedule</span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] text-ink sm:text-6xl">
            Find the right doctor and book in{" "}
            <span className="text-teal">under a minute.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-ink/65">
            MediCare Plus connects you with consultants across specialities —
            compare experience, fees and ratings, then book online.
          </p>

          <form
            onSubmit={search}
            className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
          >
            <input
              className="field sm:flex-1"
              placeholder="Search by doctor name…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search doctors by name"
            />
            <button type="submit" className="btn-primary px-7">
              Find a doctor
            </button>
          </form>

          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Link
                key={c}
                href={`/doctors?specialization=${encodeURIComponent(c)}`}
                className="rounded-full border border-teal/25 bg-white px-4 py-1.5 text-sm font-medium text-teal transition hover:bg-teal-soft"
              >
                {c}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust band */}
      <section className="border-y border-black/[0.06] bg-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 py-8 sm:grid-cols-4">
          {[
            ["50+", "Specialist doctors"],
            ["24/7", "Emergency care"],
            ["10k+", "Appointments booked"],
            ["4.8★", "Average patient rating"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="font-display text-2xl font-extrabold text-teal">
                {stat}
              </p>
              <p className="text-sm text-ink/55">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-2xl font-bold text-ink">How it works</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {[
            [
              "Create your account",
              "Register as a patient to access records, history and secure messaging.",
            ],
            [
              "Find & compare",
              "Filter doctors by speciality, location, availability and fee.",
            ],
            [
              "Book & manage",
              "Confirm an appointment online and track its status from your dashboard.",
            ],
          ].map(([title, desc], i) => (
            <div key={title} className="card p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-teal text-sm font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm text-ink/60">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/register" className="btn-primary">
            Get started
          </Link>
          <Link href="/services" className="btn-ghost">
            Browse services
          </Link>
        </div>
      </section>
    </div>
  );
}
