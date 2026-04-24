"use client";

import { Subject, AttendanceRecord } from "@/lib/types";
import { getAttendanceStats } from "@/lib/calculations";
import { cn } from "@/lib/utils";
import { AlertTriangle, CheckCircle, TrendingDown } from "lucide-react";

interface SubjectCardProps {
  subject: Subject;
  records: AttendanceRecord[];
  onClick?: () => void;
}

export function SubjectCard({ subject, records, onClick }: SubjectCardProps) {
  const stats = getAttendanceStats(subject, records);
  
  return (
    <div 
      onClick={onClick}
      className={cn(
        "bg-[var(--card-bg)] rounded-2xl p-5 border border-[var(--border-color)] shadow-sm transition-all duration-200",
        onClick ? "cursor-pointer hover:shadow-md hover:border-indigo-200 dark:hover:border-indigo-800" : ""
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-indigo-600 transition-colors">
            {subject.name}
          </h3>
          <p className="text-sm text-gray-500 font-medium">{subject.code} • {subject.professor}</p>
        </div>
        
        {/* Badge */}
        <div className={cn(
          "px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1.5",
          stats.status === "danger" ? "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400" :
          stats.status === "warning" ? "bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400" :
          "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400"
        )}>
          {stats.status === "danger" ? <AlertTriangle className="w-4 h-4" /> : 
           stats.status === "warning" ? <TrendingDown className="w-4 h-4" /> : 
           <CheckCircle className="w-4 h-4" />}
          {stats.attendancePercentage}%
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1.5">
          <span>{stats.attendedClasses} / {stats.totalClasses} Attended</span>
          <span>Target: {subject.requiredPercentage || 75}%</span>
        </div>
        <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
          <div 
            className={cn(
              "h-full rounded-full transition-all duration-500 ease-out",
              stats.status === "danger" ? "bg-red-500" :
              stats.status === "warning" ? "bg-yellow-500" : "bg-green-500"
            )}
            style={{ width: `${Math.min(100, stats.attendancePercentage)}%` }}
          />
        </div>
      </div>

      {/* Insights */}
      <div className="pt-3 border-t border-[var(--border-color)] flex justify-between items-center text-sm">
        {stats.status === "danger" ? (
          <span className="text-red-600 dark:text-red-400 font-medium">
            Attend next {stats.classesToReachTarget} class{stats.classesToReachTarget !== 1 ? 'es' : ''} to reach {subject.requiredPercentage}%
          </span>
        ) : (
          <span className="text-gray-500 dark:text-gray-400">
            Can skip next <strong className="text-indigo-600 dark:text-indigo-400 font-bold">{stats.classesCanSkip}</strong> class{stats.classesCanSkip !== 1 ? 'es' : ''}
          </span>
        )}
      </div>
    </div>
  );
}
