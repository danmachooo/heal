import { Heart, Thermometer, Activity, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudentCard } from "@/components/StudentCard";
import { HealthGauge } from "@/components/HealthGauge";
import { PredictionCard } from "@/components/PredictionCard";

interface Student {
  name: string;
  id: string;
  grade: string;
  photo: string;
}

interface HealthData {
  heartRate: number;
  oxygenLevel: number;
  temperature: number;
}

interface ResultsDisplayProps {
  student: Student;
  healthData: HealthData;
  onReset: () => void;
}

// Mock prediction logic based on health data
const getPrediction = (data: HealthData) => {
  const isHeartRateNormal = data.heartRate >= 60 && data.heartRate <= 100;
  const isOxygenNormal = data.oxygenLevel >= 95;
  const isTempNormal = data.temperature >= 36.1 && data.temperature <= 37.2;

  const normalCount = [isHeartRateNormal, isOxygenNormal, isTempNormal].filter(Boolean).length;

  if (normalCount === 3) {
    return {
      label: "healthy" as const,
      confidence: 97,
      advice: [
        "Continue maintaining a healthy lifestyle with regular exercise",
        "Stay hydrated throughout the day (8 glasses of water recommended)",
        "Maintain good sleep hygiene (7-9 hours per night)",
        "Keep up with balanced nutrition and regular meal times",
      ],
    };
  }

  if (normalCount === 2) {
    return {
      label: "monitor" as const,
      confidence: 85,
      advice: [
        "Monitor your vital signs regularly over the next few days",
        "Ensure adequate rest and avoid strenuous activities temporarily",
        "Stay well-hydrated and maintain a balanced diet",
        "Consult the school nurse if symptoms persist or worsen",
        "Inform your parents/guardians about today's readings",
      ],
    };
  }

  return {
    label: "attention" as const,
    confidence: 92,
    advice: [
      "Visit the school nurse immediately for a comprehensive evaluation",
      "Avoid physical activities until cleared by medical personnel",
      "Parents/guardians will be notified of these readings",
      "Bring medical records if you have any existing conditions",
      "Follow up with your primary care physician within 24-48 hours",
    ],
  };
};

export const ResultsDisplay = ({ student, healthData, onReset }: ResultsDisplayProps) => {
  const prediction = getPrediction(healthData);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-background via-primary/5 to-secondary/5">
      <div className="max-w-7xl mx-auto space-y-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-primary/10 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary">Health Check Complete</span>
          </div>
          <h1 className="text-5xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Analysis Results
          </h1>
          <p className="text-muted-foreground text-lg">
            Comprehensive health assessment powered by AI
          </p>
        </div>

        {/* Student Information */}
        <StudentCard
          name={student.name}
          id={student.id}
          grade={student.grade}
          section="Section A"
          dateOfBirth="March 15, 2010"
        />

        {/* Health Gauges */}
        <div className="grid md:grid-cols-3 gap-6">
          <HealthGauge
            value={healthData.heartRate}
            maxValue={120}
            minValue={40}
            optimalMin={60}
            optimalMax={100}
            label="Heart Rate"
            unit="BPM"
            icon={<Heart className="w-full h-full" />}
            color="bg-gradient-to-r from-secondary to-secondary/80"
          />

          <HealthGauge
            value={healthData.oxygenLevel}
            maxValue={100}
            minValue={80}
            optimalMin={95}
            optimalMax={100}
            label="Blood Oxygen"
            unit="%"
            icon={<Activity className="w-full h-full" />}
            color="bg-gradient-to-r from-primary to-primary/80"
          />

          <HealthGauge
            value={healthData.temperature}
            maxValue={39}
            minValue={35}
            optimalMin={36.1}
            optimalMax={37.2}
            label="Body Temperature"
            unit="°C"
            icon={<Thermometer className="w-full h-full" />}
            color="bg-gradient-to-r from-accent to-accent/80"
          />
        </div>

        {/* AI Prediction Card */}
        <PredictionCard
          label={prediction.label}
          confidence={prediction.confidence}
          advice={prediction.advice}
        />

        {/* Action Button */}
        <div className="flex justify-center pt-8">
          <Button
            onClick={onReset}
            size="lg"
            className="text-lg px-16 py-7 bg-gradient-to-r from-primary via-primary-glow to-secondary hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-5 h-5 mr-2" />
            Check Next Student
          </Button>
        </div>
      </div>
    </div>
  );
};
