import { ApplicationStatus, JobApplication } from './types';

export const MOCK_APPLICATIONS: JobApplication[] = [
  {
    id: '1',
    company: 'TechCorp Inc.',
    role: 'Frontend Engineer Intern',
    location: 'San Francisco, CA',
    salaryRange: '$40 - $55 / hr',
    dateApplied: new Date('2023-10-15'),
    lastUpdated: new Date('2023-10-20'),
    status: ApplicationStatus.INTERVIEW,
    logoUrl: 'https://picsum.photos/40/40?random=1',
    jobDescription: 'We are looking for a React expert...'
  },
  {
    id: '2',
    company: 'DataFlow Systems',
    role: 'Junior Data Analyst',
    location: 'Remote',
    salaryRange: '$70k - $90k',
    dateApplied: new Date('2023-11-01'),
    lastUpdated: new Date('2023-11-02'),
    status: ApplicationStatus.APPLIED,
    logoUrl: 'https://picsum.photos/40/40?random=2'
  },
  {
    id: '3',
    company: 'InnovateX',
    role: 'Product Designer',
    location: 'New York, NY',
    salaryRange: '$90k - $110k',
    dateApplied: new Date('2023-09-20'),
    lastUpdated: new Date('2023-09-25'),
    status: ApplicationStatus.REJECTED,
    logoUrl: 'https://picsum.photos/40/40?random=3'
  },
  {
    id: '4',
    company: 'CloudNine',
    role: 'Backend Developer',
    location: 'Austin, TX',
    salaryRange: '$85k - $105k',
    dateApplied: new Date('2023-11-10'),
    lastUpdated: new Date('2023-11-12'),
    status: ApplicationStatus.SCREENING,
    logoUrl: 'https://picsum.photos/40/40?random=4'
  },
  {
    id: '5',
    company: 'GreenEarth',
    role: 'Software Engineer I',
    location: 'Seattle, WA',
    salaryRange: '$110k - $130k',
    dateApplied: new Date('2023-11-15'),
    lastUpdated: new Date('2023-11-15'),
    status: ApplicationStatus.SAVED,
    logoUrl: 'https://picsum.photos/40/40?random=5'
  },
   {
    id: '6',
    company: 'Nebula AI',
    role: 'ML Engineer Intern',
    location: 'Boston, MA',
    salaryRange: '$50 - $65 / hr',
    dateApplied: new Date('2023-11-18'),
    lastUpdated: new Date('2023-11-19'),
    status: ApplicationStatus.OFFER,
    logoUrl: 'https://picsum.photos/40/40?random=6'
  }
];

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.SAVED]: 'bg-gray-100 text-gray-700 border-gray-200',
  [ApplicationStatus.APPLIED]: 'bg-blue-50 text-blue-700 border-blue-200',
  [ApplicationStatus.SCREENING]: 'bg-purple-50 text-purple-700 border-purple-200',
  [ApplicationStatus.INTERVIEW]: 'bg-amber-50 text-amber-700 border-amber-200',
  [ApplicationStatus.OFFER]: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  [ApplicationStatus.REJECTED]: 'bg-rose-50 text-rose-700 border-rose-200',
};

export const STATUS_COLUMNS = [
  ApplicationStatus.SAVED,
  ApplicationStatus.APPLIED,
  ApplicationStatus.SCREENING,
  ApplicationStatus.INTERVIEW,
  ApplicationStatus.OFFER,
  ApplicationStatus.REJECTED
];