"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Check, X, Minus, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AttendancePage() {
  const { subjects, attendance, bulkMarkAttendance, deleteAttendanceRecord, addAttendanceRecord } = useStore();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const handleStatusChange = (subjectId: string, status: "present" | "absent" | "no_class") => {
    addAttendanceRecord({
      subjectId,
      date: selectedDate,
      status
    });
  };

  const getRecordForSubject = (subjectId: string) => {
    return attendance.find(r => r.subjectId === subjectId && r.date === selectedDate);
  };

  const handleBulkPresent = () => {
    bulkMarkAttendance(selectedDate, "present");
  };

  if (subjects.length === 0) {
    return (
      <div className="text-center py-20 bg-[var(--card-bg)] rounded-3xl border border-dashed border-[var(--border-color)]">
        <h2 className="text-xl font-bold mb-2">No Subjects Found</h2>
        <p className="text-gray-500">Please add subjects first before marking attendance.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--border-color)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black mb-1">Mark Attendance</h1>
          <p className="text-sm text-gray-500">Record your classes for the selected date.</p>
        </div>

        <div className="max-w-[200px] w-full">
          <div className="relative">
            <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-[var(--border-color)] rounded-xl font-medium focus:ring-2 focus:ring-indigo-500 outline-none transition-all cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border-color)] overflow-hidden shadow-sm">
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 border-b border-[var(--border-color)] flex justify-between items-center">
          <h3 className="font-bold text-gray-700 dark:text-gray-300">
            {format(new Date(selectedDate), "EEEE, do MMMM yyyy")}
          </h3>
          <button 
            onClick={handleBulkPresent}
            className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-3 py-1.5 rounded-lg transition"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark all Present
          </button>
        </div>

        <div className="divide-y divide-[var(--border-color)]">
          {subjects.map(sub => {
            const record = getRecordForSubject(sub.id);
            const status = record?.status;

            return (
              <div key={sub.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-lg">{sub.name}</h4>
                  <p className="text-sm text-gray-500 font-medium">{sub.code}</p>
                </div>

                <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1 overflow-hidden">
                  <button 
                    onClick={() => handleStatusChange(sub.id, "present")}
                    className={cn(
                      "flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all",
                      status === "present" ? "bg-green-500 text-white shadow-md" : "text-gray-600 dark:text-gray-400 hover:text-green-600 hover:bg-green-50"
                    )}
                  >
                    <Check className="w-4 h-4" />
                    Present
                  </button>
                  <button 
                    onClick={() => handleStatusChange(sub.id, "absent")}
                    className={cn(
                      "flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all",
                      status === "absent" ? "bg-red-500 text-white shadow-md" : "text-gray-600 dark:text-gray-400 hover:text-red-600 hover:bg-red-50"
                    )}
                  >
                    <X className="w-4 h-4" />
                    Absent
                  </button>
                  <button 
                    onClick={() => handleStatusChange(sub.id, "no_class")}
                    className={cn(
                      "flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg font-semibold text-sm transition-all",
                      status === "no_class" ? "bg-gray-500 text-white shadow-md" : "text-gray-600 dark:text-gray-400 hover:text-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700"
                    )}
                  >
                    <Minus className="w-4 h-4" />
                    Holiday
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
