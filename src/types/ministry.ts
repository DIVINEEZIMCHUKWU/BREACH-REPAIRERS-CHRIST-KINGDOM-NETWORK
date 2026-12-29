export type UserRole = 'member' | 'disciple' | 'worker' | 'minister' | 'admin';

export interface MemberProfile {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  role: UserRole;
  membershipStatus: 'pending' | 'preview';
  assignedUnit?: string;
  joinedDate?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  mode: 'live' | 'preview';
  message: string;
  data?: T;
  errors?: Record<string, string>;
}

export interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface RegistrationSubmission {
  firstName: string;
  middleName?: string;
  surname: string;
  placeOfNativity: string;
  permanentAddress: string;
  currentAddress: string;
  nationality: string;
  phone: string;
  email: string;
  bornAgain: 'Yes' | 'No';
  spiritBaptized: 'Yes' | 'No';
  desiredRole:
    | 'Member'
    | 'Disciple'
    | 'Worker'
    | 'Missionary'
    | 'Intercessor'
    | 'Minister'
    | 'None of the Above';
  howHeard: string;
}

export interface MemberApplication extends RegistrationSubmission {
  id: string;
  fullName: string;
  submittedAt: string;
  status: 'New (Preview)';
}

export interface EventFlyer {
  id: string;
  title: string;
  subtitle: string;
  month?: string;
  imageUrl: string;
  addedAt: string;
}

export interface ProgrammeEnquirySubmission {
  fullName: string;
  email: string;
  phone: string;
  programme: string;
  message: string;
}

export interface TestimonySubmission {
  name: string;
  email: string;
  category: string;
  testimony: string;
  consentToPublish: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Church Gatherings'
    | 'Worship'
    | 'Conferences'
    | 'Prayer Meetings'
    | 'Outreach'
    | 'Ministry Activities'
    | 'Leadership & Official Events';
  url: string;
  alt: string;
  aspect: 'landscape' | 'portrait' | 'square';
}

export interface RegistrationDocument {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  alt: string;
}

export interface QuoteItem {
  id: string;
  index: number;
  url: string;
  alt: string;
}

export interface VideoAsset {
  id: string;
  index: number;
  title: string;
  category: string;
  description: string;
  /** Same-origin direct MP4 streaming URL */
  mp4Url: string;
  posterUrl: string;
}

export interface TestimonyRecord {
  id: string;
  author: string;
  category: string;
  title: string;
  body: string;
  submittedAt: string;
  imageUrl?: string;
  location?: string;
}

export interface ServiceUnit {
  number: number;
  name: string;
  duties: string[];
  qualifications: string[];
}

export interface AnnualProgramme {
  month: string;
  monthIndex: number;
  programme: string;
  focus: string;
}

export interface WeeklyProgramme {
  day: string;
  title: string;
  note?: string;
}

export interface GovernanceOffice {
  id: string;
  order: number;
  title: string;
  ecclesiasticalAuthority?: string;
  corporateAuthority?: string;
  role?: string;
  description: string;
}

export interface MinisterialPortfolio {
  code: string;
  title: string;
  mandate: string;
}

export interface TerritorialLevel {
  code: string;
  title: string;
  summary: string;
}

export interface TrainingProgramme {
  id: string;
  name: string;
  acronym?: string;
  audience: string;
  division: 'Spiritual Education' | 'Secular Education';
  status: 'Active' | 'Proposed';
  summary: string;
}

export interface WelfareProgramme {
  id: string;
  name: string;
  ageGroup: string;
  summary: string;
  imageUrl?: string;
}
