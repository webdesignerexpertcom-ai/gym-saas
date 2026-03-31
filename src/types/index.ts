export type UserRole = "admin" | "trainer" | "customer";

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

export interface Member {
  id: string;
  user_id: string;
  age: number;
  gender: string;
  height: number;
  weight: number;
}

export interface Plan {
  id: string;
  name: string;
  duration_days: number;
  price: number;
}

export interface Membership {
  id: string;
  member_id: string;
  plan_id: string;
  start_date: string;
  end_date: string;
  status: "active" | "expired" | "paused";
}

export interface Payment {
  id: string;
  member_id: string;
  amount: number;
  status: "success" | "failed" | "pending";
  payment_mode: "online" | "offline";
  transaction_id: string;
  created_at: string;
}

export interface Attendance {
  id: string;
  member_id: string;
  check_in_time: string;
}

export interface ProgressLog {
  id: string;
  member_id: string;
  weight: number;
  date: string;
}

export interface TrainerNote {
  id: string;
  trainer_id: string;
  member_id: string;
  note: string;
  created_at: string;
}
