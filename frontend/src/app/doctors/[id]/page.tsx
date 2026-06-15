"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { Stars } from "@/components/DoctorCard";
import type { Appointment, Doctor, Rating } from "@/lib/types";

export default function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  const [doctor, setDoctor] = useState<Doctor | null>(null);
  const [reviews, setReviews] = useState<Rating[]>([]);
  const [loading, setLoading] = useState(true);

  // Booking form state
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [feedback, setFeedback] = useState("");

  // Review form state
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");

  async function load() {
    try {
      const [doc, revs] = await Promise.all([
        api.get<Doctor>(`/api/doctors/${id}`, false),
        api.get<Rating[]>(`/api/ratings/doctor/${id}`, false),
      ]);
      setDoctor(doc);
      setReviews(revs);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function book(e: React.FormEvent) {
    e.preventDefault();
    setFeedback("");
    if (!user) {
      router.push("/login");
      return;
    }
    if (user.role !== "patient") {
      setFeedback("Only patients can book appointments.");
      return;
    }
    try {
      await api.post<Appointment>("/api/appointments", {
        doctor_id: id,
        scheduled_for: new Date(date).toISOString(),
        reason,
      });
      setFeedback("Appointment requested — track it from your dashboard.");
      setDate("");
      setReason("");
    } catch (err) {
      setFeedback(
        err instanceof ApiError ? err.message : "Could not book appointment"
      );
    }
  }

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    if (!user) {
      router.push("/login");
      return;
    }
    try {
      await api.post<Rating>("/api/ratings", {
        doctor_id: id,
        score,
        comment,
      });
      setComment("");
      await load(); // refresh average + list
    } catch {
      /* ignore for brevity */
    }
  }

  if (loading) return <p className="p-12 text-ink/50">Loading…</p>;
  if (!doctor) return <p className="p-12">Doctor not found.</p>;

  // Minimum bookable datetime = now (prevents booking in the past).
  const minDateTime = new Date().toISOString().slice(0, 16);

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <button
        onClick={() => router.back()}
        className="mb-6 text-sm text-teal hover:underline"
      >
        ← Back to results
      </button>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Profile */}
        <div>
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-teal-soft font-display text-xl font-bold text-teal">
                {doctor.name.replace(/^Dr\.?\s*/i, "").slice(0, 1)}
              </div>
              <div>
                <h1 className="text-2xl font-extrabold text-ink">{doctor.name}</h1>
                <p className="text-teal">{doctor.specialization}</p>
                <div className="mt-1 flex items-center gap-2">
                  <Stars value={doctor.average_rating} />
                  <span className="text-sm text-ink/50">
                    {doctor.rating_count > 0
                      ? `${doctor.average_rating} from ${doctor.rating_count} reviews`
                      : "No reviews yet"}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-ink/70">{doctor.bio}</p>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-ink/50">Experience</dt>
                <dd className="font-semibold">{doctor.experience_years} years</dd>
              </div>
              <div>
                <dt className="text-ink/50">Qualifications</dt>
                <dd className="font-semibold">{doctor.qualifications}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Location</dt>
                <dd className="font-semibold">{doctor.location}</dd>
              </div>
              <div>
                <dt className="text-ink/50">Consultation fee</dt>
                <dd className="font-semibold">
                  Rs {doctor.consultation_fee.toLocaleString()}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-ink/50">Available</dt>
                <dd className="mt-1 flex flex-wrap gap-1.5">
                  {doctor.available_days.map((d) => (
                    <span key={d} className="badge">
                      {d}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          {/* Reviews */}
          <div className="mt-6">
            <h2 className="text-lg font-bold text-ink">Patient reviews</h2>
            <div className="mt-3 space-y-3">
              {reviews.length === 0 && (
                <p className="text-sm text-ink/55">
                  Be the first to review this doctor.
                </p>
              )}
              {reviews.map((r) => (
                <div key={r.id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">{r.patient_name}</span>
                    <Stars value={r.score} />
                  </div>
                  {r.comment && (
                    <p className="mt-1.5 text-sm text-ink/70">{r.comment}</p>
                  )}
                </div>
              ))}
            </div>

            {/* Leave a review (patients only) */}
            {user?.role === "patient" && (
              <form onSubmit={submitReview} className="card mt-4 space-y-3 p-4">
                <p className="font-semibold text-ink">Leave a review</p>
                <select
                  className="field"
                  value={score}
                  onChange={(e) => setScore(Number(e.target.value))}
                >
                  {[5, 4, 3, 2, 1].map((s) => (
                    <option key={s} value={s}>
                      {s} star{s > 1 ? "s" : ""}
                    </option>
                  ))}
                </select>
                <textarea
                  className="field"
                  rows={2}
                  placeholder="Share your experience…"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
                <button className="btn-teal">Submit review</button>
              </form>
            )}
          </div>
        </div>

        {/* Booking panel — the primary action, so it uses the coral CTA. */}
        <aside className="lg:sticky lg:top-24 lg:h-fit">
          <form onSubmit={book} className="card space-y-4 p-6">
            <h2 className="text-lg font-bold text-ink">Book an appointment</h2>
            {feedback && (
              <p className="rounded-lg bg-teal-soft px-3 py-2 text-sm text-teal-dark">
                {feedback}
              </p>
            )}
            <div>
              <label className="label">Date & time</label>
              <input
                type="datetime-local"
                className="field"
                min={minDateTime}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="label">Reason for visit</label>
              <textarea
                className="field"
                rows={3}
                placeholder="Briefly describe your concern…"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
            <button className="btn-primary w-full">
              {user ? "Request appointment" : "Log in to book"}
            </button>
            <p className="text-center text-xs text-ink/45">
              You can cancel any time from your dashboard.
            </p>
          </form>
        </aside>
      </div>
    </div>
  );
}
