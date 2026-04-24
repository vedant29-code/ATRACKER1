import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color?: "primary" | "success" | "warning" | "danger";
}

export function StatsCard({ title, value, icon, trend, color = "primary" }: StatsCardProps) {
  const colorStyles = {
    primary: "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900",
    success: "bg-green-50 text-green-600 dark:bg-green-500/10 dark:text-green-400 border-green-100 dark:border-green-900",
    warning: "bg-yellow-50 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400 border-yellow-100 dark:border-yellow-900",
    danger: "bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 border-red-100 dark:border-red-900",
  };

  return (
    <div className="bg-[var(--card-bg)] rounded-2xl p-6 border border-[var(--border-color)] shadow-sm">
      <div className="flex items-center gap-4">
        <div className={cn("p-4 rounded-xl border", colorStyles[color])}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-black text-gray-900 dark:text-white">{value}</h3>
            {trend && (
              <span className={cn(
                "text-sm font-bold mb-1",
                trend.isPositive ? "text-green-500" : "text-red-500"
              )}>
                {trend.isPositive ? "+" : ""}{trend.value}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
