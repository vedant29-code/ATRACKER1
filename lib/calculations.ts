import { AttendanceRecord, Subject } from "./types";

export interface SubjectStats {
  subjectId: string;
  totalClasses: number;
  attendedClasses: number;
  absentClasses: number;
  attendancePercentage: number;
  isAtRisk: boolean;
  status: "safe" | "warning" | "danger";
  classesToReachTarget: number;
  classesCanSkip: number;
}

export function getAttendanceStats(
  subject: Subject,
  records: AttendanceRecord[]
): SubjectStats {
  const subjectRecords = records.filter((r) => r.subjectId === subject.id);
  const attendedClasses = subjectRecords.filter((r) => r.status === "present").length;
  const absentClasses = subjectRecords.filter((r) => r.status === "absent").length;
  
  // "no_class" records do not count towards total classes held
  const totalClasses = attendedClasses + absentClasses;
  
  const attendancePercentage = totalClasses === 0 ? 100 : (attendedClasses / totalClasses) * 100;
  const targetPercentage = subject.requiredPercentage || 75;
  const isAtRisk = attendancePercentage < targetPercentage;
  
  let status: "safe" | "warning" | "danger" = "safe";
  if (attendancePercentage < targetPercentage) status = "danger";
  else if (attendancePercentage < targetPercentage + 10) status = "warning";

  // Calculate classes needed to reach target %
  // Equation: (attended + X) / (total + X) = target / 100
  let classesToReachTarget = 0;
  if (attendancePercentage < targetPercentage) {
    const requiredTotal = Math.ceil((targetPercentage * totalClasses - 100 * attendedClasses) / (100 - targetPercentage));
    classesToReachTarget = Math.max(0, requiredTotal);
  }

  // Calculate classes that can be safely skipped
  // Equation: attended / (total + Y) = target / 100
  let classesCanSkip = 0;
  if (attendancePercentage > targetPercentage && totalClasses > 0) {
    const allowedTotal = Math.floor((100 * attendedClasses) / targetPercentage);
    classesCanSkip = Math.max(0, allowedTotal - totalClasses);
  }

  return {
    subjectId: subject.id,
    totalClasses,
    attendedClasses,
    absentClasses,
    attendancePercentage: Number(attendancePercentage.toFixed(1)),
    isAtRisk,
    status,
    classesToReachTarget,
    classesCanSkip,
  };
}

export function getOverallStats(subjects: Subject[], records: AttendanceRecord[]) {
  const allStats = subjects.map(sub => getAttendanceStats(sub, records));
  const totalHeld = allStats.reduce((sum, stat) => sum + stat.totalClasses, 0);
  const totalAttended = allStats.reduce((sum, stat) => sum + stat.attendedClasses, 0);
  const overallPercentage = totalHeld === 0 ? 100 : (totalAttended / totalHeld) * 100;
  const atRiskCount = allStats.filter(stat => stat.isAtRisk).length;

  return {
    totalHeld,
    totalAttended,
    overallPercentage: Number(overallPercentage.toFixed(1)),
    atRiskCount,
    allStats
  };
}
