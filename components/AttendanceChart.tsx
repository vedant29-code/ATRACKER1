"use client";

import { useStore } from "@/lib/store";
import { getOverallStats } from "@/lib/calculations";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

export function AttendanceChart() {
  const { subjects, attendance } = useStore();
  const { allStats } = getOverallStats(subjects, attendance);

  const data = allStats.map(stat => {
    const subject = subjects.find(s => s.id === stat.subjectId);
    return {
      name: subject?.name || "Unknown",
      shortName: subject?.code || "SUB",
      percentage: stat.attendancePercentage,
      target: subject?.requiredPercentage || 75,
      isAtRisk: stat.isAtRisk,
      status: stat.status
    };
  });

  if (data.length === 0) return null;

  return (
    <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border-color)] shadow-sm">
      <h3 className="font-bold text-lg mb-6">Subject-wise Attendance</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
            <XAxis 
              dataKey="shortName" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }} 
              dy={10} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 12 }} 
              domain={[0, 100]} 
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-gray-900 border border-gray-800 text-white p-3 rounded-lg shadow-xl text-sm">
                      <p className="font-bold mb-1">{data.name}</p>
                      <p className="text-gray-300">Attendance: <span className={data.isAtRisk ? 'text-red-400 font-bold' : 'text-green-400 font-bold'}>{data.percentage}%</span></p>
                      <p className="text-gray-400 text-xs mt-1">Target: {data.target}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="percentage" radius={[6, 6, 0, 0]} maxBarSize={50}>
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.status === 'danger' ? '#ef4444' : entry.status === 'warning' ? '#eab308' : '#22c55e'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
