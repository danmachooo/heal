import { Brain, AlertCircle, CheckCircle, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";

interface PredictionCardProps {
  label: "healthy" | "monitor" | "attention";
  confidence: number;
  advice: string[];
}

export const PredictionCard = ({ label, confidence, advice }: PredictionCardProps) => {
  const config = {
    healthy: {
      icon: CheckCircle,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      title: "Health Status: Normal",
      description: "All vital signs are within healthy ranges",
    },
    monitor: {
      icon: Activity,
      color: "text-primary",
      bgColor: "bg-primary/10",
      title: "Health Status: Monitor",
      description: "Some readings require attention",
    },
    attention: {
      icon: AlertCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
      title: "Health Status: Attention Needed",
      description: "Immediate consultation recommended",
    },
  };

  const { icon: Icon, color, bgColor, title, description } = config[label];

  return (
    <Card className={`glass-card p-8 ${bgColor} border-2`}>
      <div className="flex items-start gap-6">
        {/* AI Brain Icon */}
        <div className="relative">
          <div className={`absolute inset-0 ${color} opacity-20 blur-xl animate-pulse`} />
          <div className={`relative p-4 rounded-2xl ${bgColor} ${color}`}>
            <Brain className="w-12 h-12" />
          </div>
        </div>

        {/* Prediction Content */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Icon className={`w-6 h-6 ${color}`} />
            <h3 className="text-2xl font-bold">{title}</h3>
          </div>
          <p className="text-muted-foreground mb-4">{description}</p>

          {/* Confidence Meter */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">AI Confidence</span>
              <span className={`text-sm font-bold ${color}`}>{confidence}%</span>
            </div>
            <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
              <div
                className={`h-full ${color} bg-current transition-all duration-1000`}
                style={{ width: `${confidence}%` }}
              />
            </div>
          </div>

          {/* Recommendations */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
              Recommendations
            </h4>
            <div className="space-y-2">
              {advice.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-3 bg-background/50 rounded-xl"
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${color} bg-current mt-2`} />
                  <p className="text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
