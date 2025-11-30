export type UserRole = 'student' | 'employer' | 'officer' | 'admin';

export enum ApplicationStatus {
  SAVED = 'Saved',
  APPLIED = 'Applied',
  SCREENING = 'Screening',
  INTERVIEW = 'Interview',
  OFFER = 'Offer',
  REJECTED = 'Rejected'
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  location: string;
  salaryRange?: string;
  dateApplied?: Date;
  lastUpdated: Date;
  status: ApplicationStatus;
  logoUrl?: string;
  notes?: string;
  jobDescription?: string;
}

export interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
  color: string;
}