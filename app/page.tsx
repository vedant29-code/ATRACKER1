"use client";

import { useStore } from "@/lib/store";
import { getOverallStats } from "@/lib/calculations";
import { StatsCard } from "@/components/StatsCard";
import { SubjectCard } from "@/components/SubjectCard";
import { BunkCalculator } from "@/components/BunkCalculator";
import { AttendanceChart } from "@/components/AttendanceChart";
import { EmptyState } from "@/components/EmptyState";
import { BookOpen, CheckCircle, AlertTriangle, CalendarDays } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";

export default function Dashboard() {
  const { subjects, attendance, userProfile, logout } = useStore();
  const { totalHeld, totalAttended, overallPercentage, atRiskCount } = getOverallStats(subjects, attendance);
  const [hasFired, setHasFired] = useState(false);

  useEffect(() => {
    if (overallPercentage >= 90 && totalHeld > 0 && !hasFired) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      setHasFired(true);
    }
  }, [overallPercentage, totalHeld, hasFired]);

  if (subjects.length === 0) {
    return (
      <div className="max-w-3xl mx-auto mt-12">
        <EmptyState 
          icon={<BookOpen className="w-8 h-8" />}
          title="Welcome to Tracker!"
          description="You haven't added any subjects yet. Start by setting up your semester subjects and their required attendance targets."
          action={
            <Link href="/subjects" className="inline-block px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition">
              Add Your First Subject
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-black mb-1">
            {userProfile ? `Welcome, ${userProfile.name}!` : 'Dashboard'}
          </h1>
          <p className="text-gray-500 font-medium">Here&apos;s your attendance overview</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={logout} className="md:hidden flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          </button>
          <Link href="/attendance" className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition">
            <CheckCircle className="w-5 h-5" />
            Mark Attendance
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Overall Attendance" 
          value={`${overallPercentage}%`}
          icon={<TrendingUpIcon value={overallPercentage} />}
          color={overallPercentage < 75 ? "danger" : overallPercentage < 85 ? "warning" : "success"}
        />
        <StatsCard 
          title="Total Classes Attended" 
          value={`${totalAttended} / ${totalHeld}`}
          icon={<CalendarDays className="w-6 h-6" />}
          color="primary"
        />
        <StatsCard 
          title="Subjects Tracked" 
          value={subjects.length}
          icon={<BookOpen className="w-6 h-6" />}
          color="primary"
        />
        <StatsCard 
          title="At Risk Subjects" 
          value={atRiskCount}
          icon={<AlertTriangle className="w-6 h-6" />}
          color={atRiskCount > 0 ? "danger" : "success"}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <AttendanceChart />
          
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-lg">Your Subjects</h3>
              <Link href="/subjects" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700">Manage All</Link>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {subjects.slice(0, 4).map(sub => (
                <SubjectCard key={sub.id} subject={sub} records={attendance} />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <BunkCalculator subjects={subjects} records={attendance} />
        </div>
      </div>
    </div>
  );
}

function TrendingUpIcon({ value }: { value: number }) {
  if (value < 75) return <AlertTriangle className="w-6 h-6" />;
  if (value < 85) return <CheckCircle className="w-6 h-6 opacity-70" />;
  return <CheckCircle className="w-6 h-6" />;
}
