"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Doctor } from "@/lib/types";
import { DoctorCard } from "@/components/DoctorCard";

const SPECIALITIES = [
  "Cardiology",
  "Pediatrics",
  "Radiology",
  "Dermatology",
  "General Medicine",
];
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function DoctorsBrowser() {
  const params = useSearchParams();

  // Filters are seeded from the URL so links from the home page work.
  const [q, setQ] = useState(params.get("q") ?? "");
  const [specialization, setSpecialization] = useState(
    params.get("specialization") ?? ""
  );
  const [location, setLocation] = useState("");
  const [availableDay, setAvailableDay] = useState("");
  const [maxFee, setMaxFee] = useState("");

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Re-fetch whenever any filter changes (debounced lightly via the effect).
  useEffect(() => {
    const controller = new AbortController();
    const run = async () => {
      setLoading(true);
      setError("");
      const qs = new URLSearchParams();
      if (q) qs.set("q", q);
      if (specialization) qs.set("specialization", specialization);
      if (location) qs.set("location", location);
      if (availableDay) qs.set("available_day", availableDay);
      if (maxFee) qs.set("max_fee", maxFee);
      try {
        const data = await api.get<Doctor[]>(
          `/api/doctors?${qs.toString()}`,
          false
        );
        setDoctors(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not load doctors");
      } finally {
        setLoading(false);
      }
    };
    const t = setTimeout(run, 250);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [q, specialization, location, availableDay, maxFee]);

  function reset() {
    setQ("");
    setSpecialization("");
    setLocation("");
    setAvailableDay("");
    setMaxFee("");
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold text-ink">Find a doctor</h1>
      <p className="mt-1 text-ink/60">
        Filter by speciality, location, availability and consultation fee.
      </p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filter sidebar */}
        <aside className="card h-fit space-y-4 p-5">
          <div>
            <label className="label">Doctor name</label>
            <input
              className="field"
              placeholder="e.g. Perera"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Speciality</label>
            <select
              className="field"
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
            >
              <option value="">All specialities</option>
              {SPECIALITIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Location</label>
            <input
              className="field"
              placeholder="e.g. Colombo"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          <div>
            <label className="label">Available on</label>
            <select
              className="field"
              value={availableDay}
              onChange={(e) => setAvailableDay(e.target.value)}
            >
              <option value="">Any day</option>
              {DAYS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Max fee (Rs)</label>
            <input
              type="number"
              className="field"
              placeholder="e.g. 4000"
              value={maxFee}
              onChange={(e) => setMaxFee(e.target.value)}
            />
          </div>
          <button onClick={reset} className="btn-ghost w-full">
            Clear filters
          </button>
        </aside>

        {/* Results */}
        <section>
          {loading ? (
            <p className="text-ink/50">Loading doctors…</p>
          ) : error ? (
            <p className="rounded-lg bg-coral/10 px-4 py-3 text-coral-dark">
              {error}
            </p>
          ) : doctors.length === 0 ? (
            <div className="card grid place-items-center p-12 text-center">
              <p className="font-semibold text-ink">No doctors match these filters.</p>
              <p className="mt-1 text-sm text-ink/55">
                Try widening your search or clearing filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {doctors.map((d) => (
                <DoctorCard key={d.id} doctor={d} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default function DoctorsPage() {
  // useSearchParams must sit inside a Suspense boundary in the App Router.
  return (
    <Suspense fallback={<div className="p-12 text-ink/50">Loading…</div>}>
      <DoctorsBrowser />
    </Suspense>
  );
}
