import { Heart } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface PulseOximeterStepProps {
  progress: number;
  heartRate?: number;
  oxygenLevel?: number;
}

export const PulseOximeterStep = ({ progress, heartRate, oxygenLevel }: PulseOximeterStepProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-background via-secondary/5 to-primary/5 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl pulse-slow" />
      </div>

      <Card className="glass-card w-full max-w-2xl p-12 text-center relative z-10">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-secondary/20 rounded-full animate-pulse" />
            <div className="relative bg-gradient-to-br from-secondary to-secondary/80 p-8 rounded-full">
              <Heart className="w-20 h-20 text-white animate-pulse" />
            </div>
          </div>
        </div>
        
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
          Step 1: Pulse Oximeter
        </h2>
        
        <p className="text-2xl text-muted-foreground mb-8">
          Please place your finger in the sensor
        </p>

        <div className="space-y-6 mb-8">
          <Progress value={progress} className="h-3" />
          
          {heartRate && oxygenLevel && (
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-secondary/10 rounded-2xl p-6">
                <p className="text-sm text-muted-foreground mb-2">Heart Rate</p>
                <p className="text-4xl font-bold text-secondary">{heartRate}</p>
                <p className="text-sm text-muted-foreground">BPM</p>
              </div>
              <div className="bg-primary/10 rounded-2xl p-6">
                <p className="text-sm text-muted-foreground mb-2">Oxygen Level</p>
                <p className="text-4xl font-bold text-primary">{oxygenLevel}</p>
                <p className="text-sm text-muted-foreground">%</p>
              </div>
            </div>
          )}
        </div>

        <p className="text-sm text-muted-foreground">
          Keep your finger steady...
        </p>
      </Card>
    </div>
  );
};
