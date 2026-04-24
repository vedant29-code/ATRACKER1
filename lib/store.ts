import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppState } from './types';

const generateId = () => crypto.randomUUID();

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      subjects: [],
      attendance: [],
      settings: {
        darkMode: false,
        defaultRequiredPercentage: 75,
        semesterStartDate: new Date().toISOString().split('T')[0],
      },
      userProfile: null,
      registeredUsers: [], // Deprecated, keeping to prevent schema shape errors during transition

      login: async (email, password) => {
        try {
          const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
          });
          
          const data = await response.json();
          
          if (data.success) {
            set({ userProfile: { name: data.user.name, role: data.user.role, email: data.user.email } });
            return { success: true };
          } else {
            return { success: false, error: data.error };
          }
        } catch (error) {
          return { success: false, error: 'Network error occurred' };
        }
      },

      signup: async (name, role, email, password) => {
        try {
          const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, role, email, password }),
          });

          const data = await response.json();

          if (data.success) {
            // Automatically log them in basically
            set({ userProfile: { name: data.user.name, role: data.user.role, email: data.user.email } });
            return { success: true };
          } else {
            return { success: false, error: data.error };
          }
        } catch (error) {
          return { success: false, error: 'Network error occurred' };
        }
      },

      logout: () => set({ userProfile: null }),

      addSubject: (subject) => set((state) => ({
        subjects: [...state.subjects, { ...subject, id: generateId() }]
      })),

      updateSubject: (id, updatedFields) => set((state) => ({
        subjects: state.subjects.map((sub) => sub.id === id ? { ...sub, ...updatedFields } : sub)
      })),

      deleteSubject: (id) => set((state) => ({
        subjects: state.subjects.filter((sub) => sub.id !== id),
        attendance: state.attendance.filter((rec) => rec.subjectId !== id)
      })),

      addAttendanceRecord: (record) => set((state) => {
        // Remove existing record for the same subject and date
        const filtered = state.attendance.filter(
          (r) => !(r.subjectId === record.subjectId && r.date === record.date)
        );
        return {
          attendance: [...filtered, { ...record, id: generateId() }]
        };
      }),

      updateAttendanceRecord: (id, record) => set((state) => ({
        attendance: state.attendance.map((rec) => rec.id === id ? { ...rec, ...record } : rec)
      })),

      deleteAttendanceRecord: (id) => set((state) => ({
        attendance: state.attendance.filter((rec) => rec.id !== id)
      })),

      bulkMarkAttendance: (date, status) => set((state) => {
        const { subjects, attendance } = state;
        let newAttendance = [...attendance];
        
        subjects.forEach(subject => {
          // Remove existing for this date/subject
          newAttendance = newAttendance.filter(r => !(r.subjectId === subject.id && r.date === date));
          // Add new
          newAttendance.push({
            id: generateId(),
            subjectId: subject.id,
            date,
            status
          });
        });

        return { attendance: newAttendance };
      }),

      updateSettings: (settings) => set((state) => ({
        settings: { ...state.settings, ...settings }
      })),
    }),
    {
      name: 'attendance-storage',
    }
  )
);
