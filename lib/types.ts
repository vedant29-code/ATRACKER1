export type AttendanceStatus = 'present' | 'absent' | 'no_class';

export interface Subject {
  id: string;
  name: string;
  code: string;
  professor: string;
  requiredPercentage: number;
  color: string;
}

export interface AttendanceRecord {
  id: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
}

export interface Settings {
  darkMode: boolean;
  defaultRequiredPercentage: number;
  semesterStartDate: string;
}

export interface AppState {
  subjects: Subject[];
  attendance: AttendanceRecord[];
  settings: Settings;
  
  // Auth
  registeredUsers: any[]; // Kept generic or fully typed below
  userProfile: { name: string; role: string; email: string; } | null;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, role: string, email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  
  // Actions
  addSubject: (subject: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  
  addAttendanceRecord: (record: Omit<AttendanceRecord, 'id'>) => void;
  updateAttendanceRecord: (id: string, record: Partial<AttendanceRecord>) => void;
  deleteAttendanceRecord: (id: string) => void;
  bulkMarkAttendance: (date: string, status: AttendanceStatus) => void;
  
  updateSettings: (settings: Partial<Settings>) => void;
}
