import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: { value: number; isPositive: boolean };
  className?: string;
  color?: "navy" | "crimson" | "gold" | "emerald";
}

export function MetricCard({ title, value, icon, trend, className, color = "navy" }: MetricCardProps) {
  const colorMap = {
    navy: "bg-primary/5 text-primary border-primary/20",
    crimson: "bg-red-50 text-red-600 border-red-200",
    gold: "bg-amber-50 text-amber-600 border-amber-200",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-200",
  };

  const iconColorMap = {
    navy: "bg-primary text-white",
    crimson: "bg-red-600 text-white",
    gold: "bg-amber-500 text-white",
    emerald: "bg-emerald-600 text-white",
  };

  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl p-6 border shadow-sm transition-all duration-300 hover:shadow-md",
      "bg-white",
      className
    )}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-3 rounded-xl shadow-inner", iconColorMap[color])}>
          {icon}
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full",
            trend.isPositive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
          )}>
            {trend.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {Math.abs(trend.value)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">{title}</p>
        <h3 className="text-3xl font-display font-bold mt-1 text-foreground">{value}</h3>
      </div>
      
      {/* Decorative gradient overlay */}
      <div className={cn(
        "absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-10 blur-2xl",
        color === "navy" && "bg-primary",
        color === "crimson" && "bg-red-600",
        color === "gold" && "bg-amber-500",
        color === "emerald" && "bg-emerald-600",
      )} />
    </div>
  );
}
