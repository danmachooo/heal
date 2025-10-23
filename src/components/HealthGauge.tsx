import { useEffect, useState } from "react";

interface HealthGaugeProps {
  value: number;
  maxValue: number;
  minValue: number;
  optimalMin: number;
  optimalMax: number;
  label: string;
  unit: string;
  icon: React.ReactNode;
  color: string;
}

export const HealthGauge = ({
  value,
  maxValue,
  minValue,
  optimalMin,
  optimalMax,
  label,
  unit,
  icon,
  color,
}: HealthGaugeProps) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  const percentage = ((value - minValue) / (maxValue - minValue)) * 100;
  const isOptimal = value >= optimalMin && value <= optimalMax;
  const isLow = value < optimalMin;
  const isHigh = value > optimalMax;

  const statusColor = isOptimal ? "text-secondary" : isLow ? "text-primary" : "text-accent";
  const bgColor = isOptimal ? "bg-secondary/20" : isLow ? "bg-primary/20" : "bg-accent/20";

  return (
    <div className={`glass-card p-6 rounded-2xl relative overflow-hidden ${bgColor}`}>
      <div className="absolute top-0 right-0 opacity-10">
        <div className={`w-32 h-32 ${statusColor}`}>{icon}</div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className={`p-2 rounded-xl ${bgColor} ${statusColor}`}>{icon}</div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">{label}</p>
            <p className={`text-xs ${statusColor}`}>
              {isOptimal ? "● Normal" : isLow ? "● Low" : "● High"}
            </p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-baseline gap-2">
            <span className={`text-5xl font-bold ${statusColor}`}>
              {animatedValue}
            </span>
            <span className="text-xl text-muted-foreground">{unit}</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative h-3 bg-muted/30 rounded-full overflow-hidden">
          <div
            className={`absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out ${color}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted-foreground mt-2">
          <span>{minValue}</span>
          <span className="font-medium">
            Optimal: {optimalMin}-{optimalMax}
          </span>
          <span>{maxValue}</span>
        </div>
      </div>
    </div>
  );
};
