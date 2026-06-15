"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import type { Appointment } from "@/lib/types";

function DoctorHome() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    api.get<Appointment[]>("/api/appointments").then(setAppointments);
  }, []);

  const pending = appointments.filter((a) => a.status === "pending").length;
  const confirmed = appointments.filter((a) => a.status === "confirmed").length;
  const today = appointments.filter((a) => {
    const d = new Date(a.scheduled_for);
    const now = new Date();
    return d.toDateString() === now.toDateString();
  }).length;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-extrabold text-ink">
        Welcome, {user?.name}
      </h1>
      <p className="mt-1 text-ink/60">Your appointment overview.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {[
          ["Pending requests", pending],
          ["Confirmed", confirmed],
          ["Today", today],
        ].map(([label, value]) => (
          <div key={label as string} className="card p-6">
            <p className="text-sm text-ink/55">{label}</p>
            <p className="mt-1 font-display text-3xl font-extrabold text-teal">
              {value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-8">
        <Link href="/appointments" className="btn-teal">
          Manage appointments
        </Link>
      </p>

      <p className="mt-4 text-sm text-ink/50">
        Tip: confirm or cancel pending requests from the appointments page.
      </p>
    </div>
  );
}

export default function DoctorDashboard() {
  return (
    <ProtectedRoute roles={["doctor"]}>
      <DoctorHome />
    </ProtectedRoute>
  );
}
