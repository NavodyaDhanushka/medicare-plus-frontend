"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import type { Appointment, AppointmentStatus } from "@/lib/types";

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  confirmed: "bg-teal-soft text-teal",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-rose-100 text-rose-700",
};

function AppointmentsList() {
  const { user } = useAuth();
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const data = await api.get<Appointment[]>("/api/appointments");
    setItems(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // Doctors and admins can move an appointment through its lifecycle.
  const canManage = user?.role === "doctor" || user?.role === "admin";

  async function setStatus(id: string, status: AppointmentStatus) {
    await api.patch<Appointment>(`/api/appointments/${id}/status`, { status });
    await load();
  }

  if (loading) return <p className="text-ink/50">Loading appointments…</p>;

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-ink">Appointments</h1>
      <p className="mt-1 text-ink/60">
        {user?.role === "patient"
          ? "Your booked appointments and their status."
          : "Appointments assigned to you."}
      </p>

      {items.length === 0 ? (
        <div className="card mt-8 grid place-items-center p-12 text-center">
          <p className="font-semibold text-ink">No appointments yet.</p>
        </div>
      ) : (
        <div className="mt-8 space-y-3">
          {items.map((a) => (
            <div
              key={a.id}
              className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-ink">
                  {user?.role === "patient" ? a.doctor_name : a.patient_name}
                </p>
                <p className="text-sm text-ink/60">
                  {new Date(a.scheduled_for).toLocaleString()}
                </p>
                {a.reason && (
                  <p className="mt-1 text-sm text-ink/55">“{a.reason}”</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[a.status]}`}
                >
                  {a.status}
                </span>
                {canManage && a.status !== "cancelled" && (
                  <div className="flex gap-2">
                    {a.status === "pending" && (
                      <button
                        onClick={() => setStatus(a.id, "confirmed")}
                        className="btn-teal px-3 py-1.5 text-xs"
                      >
                        Confirm
                      </button>
                    )}
                    {a.status === "confirmed" && (
                      <button
                        onClick={() => setStatus(a.id, "completed")}
                        className="btn-teal px-3 py-1.5 text-xs"
                      >
                        Mark complete
                      </button>
                    )}
                    <button
                      onClick={() => setStatus(a.id, "cancelled")}
                      className="btn-ghost px-3 py-1.5 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function AppointmentsPage() {
  return (
    <ProtectedRoute>
      <div className="mx-auto max-w-4xl px-5 py-12">
        <AppointmentsList />
      </div>
    </ProtectedRoute>
  );
}
