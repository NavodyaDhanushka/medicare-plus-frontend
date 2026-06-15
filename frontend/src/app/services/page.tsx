"use client";

import { useEffect, useMemo, useState } from "react";
import { api } from "@/lib/api";
import type { Service } from "@/lib/types";

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("All");

  useEffect(() => {
    api
      .get<Service[]>("/api/services", false)
      .then(setServices)
      .finally(() => setLoading(false));
  }, []);

  // Build the category chip list from the data itself.
  const categories = useMemo(() => {
    const set = new Set(services.map((s) => s.category));
    return ["All", ...Array.from(set)];
  }, [services]);

  const visible =
    active === "All" ? services : services.filter((s) => s.category === active);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <h1 className="text-3xl font-extrabold text-ink">Our services</h1>
      <p className="mt-1 text-ink/60">
        Explore the care we offer across departments.
      </p>

      {!loading && (
        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active === c
                  ? "bg-teal text-white"
                  : "border border-teal/25 bg-white text-teal hover:bg-teal-soft"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {loading ? (
        <p className="mt-8 text-ink/50">Loading services…</p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((s) => (
            <article key={s.id} className="card flex flex-col p-6">
              <span className="badge w-fit">{s.category}</span>
              <h3 className="mt-3 text-lg font-bold text-ink">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/60">{s.description}</p>
              <p className="mt-4 font-semibold text-teal">
                {s.price != null ? `Rs ${s.price.toLocaleString()}` : "On request"}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
