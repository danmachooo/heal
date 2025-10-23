import { Thermometer } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface TemperatureStepProps {
  progress: number;
  temperature?: number;
}

export const TemperatureStep = ({ progress, temperature }: TemperatureStepProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-background via-accent/5 to-secondary/5 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl pulse-slow" />
      </div>

      <Card className="glass-card w-full max-w-2xl p-12 text-center relative z-10">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse" />
            <div className="relative bg-gradient-to-br from-accent to-accent/80 p-8 rounded-full">
              <Thermometer className="w-20 h-20 text-white" />
            </div>
          </div>
        </div>
        
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">
          Step 2: Temperature Check
        </h2>
        
        <p className="text-2xl text-muted-foreground mb-8">
          Please place the sensor on your forehead
        </p>

        <div className="space-y-6 mb-8">
          <Progress value={progress} className="h-3" />
          
          {temperature && (
            <div className="bg-accent/10 rounded-2xl p-8 mt-8">
              <p className="text-sm text-muted-foreground mb-2">Body Temperature</p>
              <p className="text-5xl font-bold text-accent">{temperature}°C</p>
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          Hold still for accurate reading...
        </p>
      </Card>
    </div>
  );
};
