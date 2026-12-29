import { createContext, useContext, useState, type ReactNode } from 'react';
import type {
  EventFlyer,
  MemberApplication,
  RegistrationSubmission,
  UserRole,
} from '../types/ministry';

interface AuthContextValue {
  activePreviewRole: UserRole;
  setActivePreviewRole: (role: UserRole) => void;
  /** Submitted Become-a-Member applications (in-memory preview, reflects live in Dashboard) */
  memberApplications: MemberApplication[];
  addMemberApplication: (submission: RegistrationSubmission) => MemberApplication;
  /** Event flyers published via the Admin Dashboard (in-memory preview, reflects on Events page) */
  eventFlyers: EventFlyer[];
  addEventFlyer: (flyer: Omit<EventFlyer, 'id' | 'addedAt'>) => void;
  removeEventFlyer: (id: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [activePreviewRole, setActivePreviewRole] = useState<UserRole>('admin');
  const [memberApplications, setMemberApplications] = useState<MemberApplication[]>([]);
  const [eventFlyers, setEventFlyers] = useState<EventFlyer[]>([]);

  const addMemberApplication = (submission: RegistrationSubmission): MemberApplication => {
    const fullName = [
      submission.firstName,
      submission.middleName,
      submission.surname,
    ]
      .filter(Boolean)
      .join(' ');
    const entry: MemberApplication = {
      ...submission,
      fullName,
      id: `MBR-${String(Date.now()).slice(-6)}`,
      submittedAt: new Date().toLocaleString(),
      status: 'New (Preview)',
    };
    setMemberApplications((prev) => [entry, ...prev]);
    return entry;
  };

  const addEventFlyer = (flyer: Omit<EventFlyer, 'id' | 'addedAt'>) => {
    const entry: EventFlyer = {
      ...flyer,
      id: `FLY-${String(Date.now()).slice(-6)}`,
      addedAt: new Date().toLocaleDateString(),
    };
    setEventFlyers((prev) => [entry, ...prev]);
  };

  const removeEventFlyer = (id: string) => {
    setEventFlyers((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <AuthContext.Provider
      value={{
        activePreviewRole,
        setActivePreviewRole,
        memberApplications,
        addMemberApplication,
        eventFlyers,
        addEventFlyer,
        removeEventFlyer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
