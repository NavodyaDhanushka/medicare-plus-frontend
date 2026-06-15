"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import type { Appointment } from "@/lib/types";

function PatientHome() {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    api.get<Appointment[]>("/api/appointments").then(setAppointments);
  }, []);

  const upcoming = appointments.filter(
    (a) => a.status === "pending" || a.status === "confirmed"
  );

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <h1 className="text-3xl font-extrabold text-ink">
        Hello, {user?.name.split(" ")[0]}
      </h1>
      <p className="mt-1 text-ink/60">Here is a snapshot of your care.</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="card p-6">
          <p className="text-sm text-ink/55">Upcoming</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-teal">
            {upcoming.length}
          </p>
        </div>
        <div className="card p-6">
          <p className="text-sm text-ink/55">Total appointments</p>
          <p className="mt-1 font-display text-3xl font-extrabold text-ink">
            {appointments.length}
          </p>
        </div>
        <Link href="/doctors" className="card grid place-items-center p-6 text-center transition hover:shadow-lg">
          <span className="font-semibold text-teal">+ Book a new appointment</span>
        </Link>
      </div>

      <h2 className="mt-10 text-lg font-bold text-ink">Upcoming appointments</h2>
      <div className="mt-3 space-y-3">
        {upcoming.length === 0 ? (
          <p className="text-sm text-ink/55">
            Nothing scheduled.{" "}
            <Link href="/doctors" className="text-teal underline">
              Find a doctor
            </Link>
            .
          </p>
        ) : (
          upcoming.map((a) => (
            <div key={a.id} className="card flex items-center justify-between p-4">
              <div>
                <p className="font-semibold text-ink">{a.doctor_name}</p>
                <p className="text-sm text-ink/55">
                  {new Date(a.scheduled_for).toLocaleString()}
                </p>
              </div>
              <span className="badge capitalize">{a.status}</span>
            </div>
          ))
        )}
      </div>

      <p className="mt-8">
        <Link href="/appointments" className="btn-ghost">
          View all appointments
        </Link>
      </p>
    </div>
  );
}

export default function PatientDashboard() {
  return (
    <ProtectedRoute roles={["patient"]}>
      <PatientHome />
    </ProtectedRoute>
  );
}
