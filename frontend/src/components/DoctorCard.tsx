import Link from "next/link";
import type { Doctor } from "@/lib/types";

/** Read-only star rating display. */
export function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill={i <= Math.round(value) ? "#F59E0B" : "#E5E7EB"}
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function DoctorCard({ doctor }: { doctor: Doctor }) {
  const initials = doctor.name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

  return (
    <article className="card flex flex-col p-5">
      <div className="flex items-start gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-soft font-display text-lg font-bold text-teal">
          {initials}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-ink">{doctor.name}</h3>
          <p className="text-sm text-teal">{doctor.specialization}</p>
          <div className="mt-1 flex items-center gap-2">
            <Stars value={doctor.average_rating} />
            <span className="text-xs text-ink/50">
              {doctor.rating_count > 0
                ? `${doctor.average_rating} (${doctor.rating_count})`
                : "No reviews yet"}
            </span>
          </div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-y-2 text-sm">
        <dt className="text-ink/50">Experience</dt>
        <dd className="text-right font-medium">{doctor.experience_years} yrs</dd>
        <dt className="text-ink/50">Location</dt>
        <dd className="text-right font-medium">{doctor.location}</dd>
        <dt className="text-ink/50">Fee</dt>
        <dd className="text-right font-medium">
          Rs {doctor.consultation_fee.toLocaleString()}
        </dd>
      </dl>

      <Link href={`/doctors/${doctor.id}`} className="btn-teal mt-5 w-full">
        View profile & book
      </Link>
    </article>
  );
}
