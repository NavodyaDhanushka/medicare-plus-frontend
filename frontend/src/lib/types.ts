// Shared TypeScript types that mirror the FastAPI response models.

export type Role = "admin" | "doctor" | "patient";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string | null;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience_years: number;
  qualifications: string;
  consultation_fee: number;
  location: string;
  bio?: string;
  available_days: string[];
  photo_url?: string | null;
  average_rating: number;
  rating_count: number;
  user_id?: string | null;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: number | null;
}

export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "completed"
  | "cancelled";

export interface Appointment {
  id: string;
  patient_id: string;
  patient_name: string;
  doctor_id: string;
  doctor_name: string;
  scheduled_for: string;
  reason?: string;
  status: AppointmentStatus;
  created_at: string;
}

export interface Rating {
  id: string;
  doctor_id: string;
  patient_id: string;
  patient_name: string;
  score: number;
  comment?: string;
  created_at: string;
}

export interface AdminStats {
  patients: number;
  doctors: number;
  services: number;
  appointments: number;
  pending_appointments: number;
}
