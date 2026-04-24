"use client";

import { useState } from "react";
import { Subject, AttendanceRecord } from "@/lib/types";
import { getAttendanceStats } from "@/lib/calculations";
import { Calculator } from "lucide-react";

interface BunkCalculatorProps {
  subjects: Subject[];
  records: AttendanceRecord[];
}

export function BunkCalculator({ subjects, records }: BunkCalculatorProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || "");
  const [plannedSkips, setPlannedSkips] = useState(1);

  if (subjects.length === 0) return null;

  const subject = subjects.find(s => s.id === selectedSubjectId) || subjects[0];
  const stats = getAttendanceStats(subject, records);

  const predictedPercentage = stats.totalClasses + plannedSkips === 0 
    ? 100 
    : (stats.attendedClasses / (stats.totalClasses + plannedSkips)) * 100;

  const target = subject.requiredPercentage || 75;
  const willDrop = predictedPercentage < target;

  return (
    <div className="bg-indigo-600 dark:bg-indigo-900 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      
      <div className="flex items-center gap-3 mb-6 relative">
        <div className="p-2 bg-white/20 rounded-xl">
          <Calculator className="w-5 h-5 text-white" />
        </div>
        <h3 className="font-bold text-lg">Bunk Predictor</h3>
      </div>

      <div className="space-y-4 relative">
        <div>
          <label className="block text-indigo-100 text-sm mb-1.5">Select Subject</label>
          <select 
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full bg-indigo-500 text-white border-indigo-400 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-white outline-none"
          >
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-indigo-100 text-sm mb-1.5">If I skip next...</label>
          <div className="flex items-center gap-4 bg-indigo-500 rounded-xl p-1">
            <button 
              onClick={() => setPlannedSkips(Math.max(1, plannedSkips - 1))}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-indigo-400 transition-colors"
            >-</button>
            <span className="flex-1 text-center font-bold">{plannedSkips} class{plannedSkips > 1 ? 'es' : ''}</span>
            <button 
              onClick={() => setPlannedSkips(plannedSkips + 1)}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-indigo-400 transition-colors"
            >+</button>
          </div>
        </div>

        <div className="pt-4 border-t border-indigo-500/50">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm text-indigo-100">Predicted Attendance</span>
            <span className={`text-2xl font-black ${willDrop ? 'text-red-300' : 'text-green-300'}`}>
              {predictedPercentage.toFixed(1)}%
            </span>
          </div>
          {willDrop ? (
            <p className="text-xs text-red-200">Warning: You will fall below {target}%</p>
          ) : (
            <p className="text-xs text-green-200">You are safe! Above {target}%</p>
          )}
        </div>
      </div>
    </div>
  );
}
