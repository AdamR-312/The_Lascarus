export type JobStatus =
  | "WISHLIST"
  | "APPLIED"
  | "PHONE_SCREEN"
  | "TECHNICAL"
  | "ONSITE"
  | "OFFER"
  | "REJECTED"
  | "ACCEPTED"
  | "WITHDRAWN";

export interface Job {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  url?: string | null;
  notes?: string | null;
  appliedAt: string;
  updatedAt: string;
  salaryMin?: number | null;
  salaryMax?: number | null;
  location?: string | null;
  remote: boolean;
}

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  WISHLIST: "Wishlist",
  APPLIED: "Applied",
  PHONE_SCREEN: "Phone Screen",
  TECHNICAL: "Technical",
  ONSITE: "On-site",
  OFFER: "Offer",
  REJECTED: "Rejected",
  ACCEPTED: "Accepted",
  WITHDRAWN: "Withdrawn",
};

export const JOB_STATUS_COLORS: Record<JobStatus, string> = {
  WISHLIST: "bg-slate-500",
  APPLIED: "bg-blue-500",
  PHONE_SCREEN: "bg-cyan-500",
  TECHNICAL: "bg-violet-500",
  ONSITE: "bg-orange-500",
  OFFER: "bg-green-500",
  REJECTED: "bg-red-500",
  ACCEPTED: "bg-emerald-600",
  WITHDRAWN: "bg-gray-400",
};
