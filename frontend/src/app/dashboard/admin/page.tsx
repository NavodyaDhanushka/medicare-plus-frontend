"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import type { AdminStats, Doctor, Service } from "@/lib/types";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function AdminHome() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [message, setMessage] = useState("");

  // New-doctor form
  const [doc, setDoc] = useState({
    name: "",
    specialization: "",
    experience_years: 0,
    qualifications: "",
    consultation_fee: 0,
    location: "",
    bio: "",
    available_days: [] as string[],
  });

  // New-service form
  const [svc, setSvc] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
  });

  async function loadStats() {
    setStats(await api.get<AdminStats>("/api/admin/stats"));
  }

  useEffect(() => {
    loadStats();
  }, []);

  function toggleDay(day: string) {
    setDoc((d) => ({
      ...d,
      available_days: d.available_days.includes(day)
        ? d.available_days.filter((x) => x !== day)
        : [...d.available_days, day],
    }));
  }

  async function addDoctor(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post<Doctor>("/api/doctors", doc);
      setMessage(`Added Dr. ${doc.name}.`);
      setDoc({
        name: "",
        specialization: "",
        experience_years: 0,
        qualifications: "",
        consultation_fee: 0,
        location: "",
        bio: "",
        available_days: [],
      });
      loadStats();
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Could not add doctor");
    }
  }

  async function addService(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    try {
      await api.post<Service>("/api/services", {
        ...svc,
        price: svc.price ? Number(svc.price) : null,
      });
      setMessage(`Added service: ${svc.name}.`);
      setSvc({ name: "", category: "", description: "", price: "" });
      loadStats();
    } catch (err) {
      setMessage(err instanceof ApiError ? err.message : "Could not add service");
    }
  }

  const cards: [string, number][] = stats
    ? [
        ["Patients", stats.patients],
        ["Doctors", stats.doctors],
        ["Services", stats.services],
        ["Appointments", stats.appointments],
        ["Pending", stats.pending_appointments],
      ]
    : [];

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-extrabold text-ink">Admin dashboard</h1>
      <p className="mt-1 text-ink/60">Manage doctors, services and overview.</p>

      {message && (
        <p className="mt-4 rounded-lg bg-teal-soft px-4 py-2 text-sm text-teal-dark">
          {message}
        </p>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="card p-5">
            <p className="text-xs text-ink/55">{label}</p>
            <p className="mt-1 font-display text-2xl font-extrabold text-teal">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Add doctor */}
        <form onSubmit={addDoctor} className="card space-y-3 p-6">
          <h2 className="text-lg font-bold text-ink">Add a doctor</h2>
          <input
            className="field"
            placeholder="Name (e.g. Dr. Smith)"
            value={doc.name}
            onChange={(e) => setDoc({ ...doc, name: e.target.value })}
            required
          />
          <input
            className="field"
            placeholder="Specialization"
            value={doc.specialization}
            onChange={(e) => setDoc({ ...doc, specialization: e.target.value })}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              className="field"
              placeholder="Experience (yrs)"
              value={doc.experience_years || ""}
              onChange={(e) =>
                setDoc({ ...doc, experience_years: Number(e.target.value) })
              }
            />
            <input
              type="number"
              className="field"
              placeholder="Fee (Rs)"
              value={doc.consultation_fee || ""}
              onChange={(e) =>
                setDoc({ ...doc, consultation_fee: Number(e.target.value) })
              }
            />
          </div>
          <input
            className="field"
            placeholder="Qualifications"
            value={doc.qualifications}
            onChange={(e) => setDoc({ ...doc, qualifications: e.target.value })}
            required
          />
          <input
            className="field"
            placeholder="Location"
            value={doc.location}
            onChange={(e) => setDoc({ ...doc, location: e.target.value })}
            required
          />
          <textarea
            className="field"
            rows={2}
            placeholder="Short bio"
            value={doc.bio}
            onChange={(e) => setDoc({ ...doc, bio: e.target.value })}
          />
          <div className="flex flex-wrap gap-1.5">
            {DAYS.map((d) => (
              <button
                type="button"
                key={d}
                onClick={() => toggleDay(d)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  doc.available_days.includes(d)
                    ? "bg-teal text-white"
                    : "border border-teal/25 text-teal"
                }`}
              >
                {d.slice(0, 3)}
              </button>
            ))}
          </div>
          <button className="btn-teal w-full">Add doctor</button>
        </form>

        {/* Add service */}
        <form onSubmit={addService} className="card space-y-3 p-6">
          <h2 className="text-lg font-bold text-ink">Add a service</h2>
          <input
            className="field"
            placeholder="Service name"
            value={svc.name}
            onChange={(e) => setSvc({ ...svc, name: e.target.value })}
            required
          />
          <input
            className="field"
            placeholder="Category (e.g. Cardiology)"
            value={svc.category}
            onChange={(e) => setSvc({ ...svc, category: e.target.value })}
            required
          />
          <textarea
            className="field"
            rows={3}
            placeholder="Description"
            value={svc.description}
            onChange={(e) => setSvc({ ...svc, description: e.target.value })}
            required
          />
          <input
            type="number"
            className="field"
            placeholder="Price (Rs, optional)"
            value={svc.price}
            onChange={(e) => setSvc({ ...svc, price: e.target.value })}
          />
          <button className="btn-teal w-full">Add service</button>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedRoute roles={["admin"]}>
      <AdminHome />
    </ProtectedRoute>
  );
}
