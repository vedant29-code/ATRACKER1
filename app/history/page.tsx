"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";
import { Download, Filter, Search } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

export default function HistoryPage() {
  const { subjects, attendance } = useStore();
  const [filterSubject, setFilterSubject] = useState("all");

  const sortedAttendance = [...attendance].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
  const filteredAttendance = sortedAttendance.filter(record => 
    filterSubject === "all" || record.subjectId === filterSubject
  );

  const handleExportCSV = () => {
    if (filteredAttendance.length === 0) return;
    
    const headers = ["Date", "Subject", "Status"];
    const rows = filteredAttendance.map(record => {
      const subject = subjects.find(s => s.id === record.subjectId);
      return [
        record.date,
        subject?.name || "Unknown",
        record.status
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `attendance_history_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[var(--card-bg)] p-6 rounded-2xl border border-[var(--border-color)]">
        <div>
          <h1 className="text-2xl font-black mb-1">Attendance History</h1>
          <p className="text-sm text-gray-500">View and export your attendance records.</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:min-w-[200px]">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <select 
              value={filterSubject}
              onChange={e => setFilterSubject(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 bg-gray-50 dark:bg-gray-800 border border-[var(--border-color)] rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
            >
              <option value="all">All Subjects</option>
              {subjects.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
          
          <button 
            onClick={handleExportCSV}
            disabled={filteredAttendance.length === 0}
            className="flex items-center gap-2 bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400 px-4 py-2.5 rounded-xl font-semibold hover:bg-indigo-100 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>

      <div className="bg-[var(--card-bg)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
        {filteredAttendance.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50 border-b border-[var(--border-color)]">
                  <th className="px-6 py-4 text-sm font-bold text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="px-6 py-4 text-sm font-bold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-color)]">
                {filteredAttendance.map(record => {
                  const subject = subjects.find(s => s.id === record.subjectId);
                  if (!subject) return null;
                  
                  return (
                    <tr key={record.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/20 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                        {format(parseISO(record.date), 'MMM dd, yyyy')}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{subject.name}</span>
                          <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">{subject.code}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-bold capitalize",
                          record.status === "present" ? "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400" :
                          record.status === "absent" ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400" :
                          "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                        )}>
                          {record.status === "no_class" ? "Holiday" : record.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState 
            icon={<Search className="w-8 h-8" />}
            title="No Records Found"
            description="There are no attendance records matching your criteria."
            className="rounded-none border-0"
          />
        )}
      </div>
    </div>
  );
}
