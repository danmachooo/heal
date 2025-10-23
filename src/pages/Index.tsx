import { useState, useEffect } from "react";
import { WaitingScreen } from "@/components/WaitingScreen";
import { PulseOximeterStep } from "@/components/PulseOximeterStep";
import { TemperatureStep } from "@/components/TemperatureStep";
import { ResultsDisplay } from "@/components/ResultsDisplay";

type Step = "waiting" | "pulse" | "temperature" | "results";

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

// Mock student data
const mockStudents: Student[] = [
  { name: "Emma Johnson", id: "STU-2024-001", grade: "Grade 10-A", photo: "" },
  { name: "Liam Chen", id: "STU-2024-002", grade: "Grade 11-B", photo: "" },
  { name: "Sophia Martinez", id: "STU-2024-003", grade: "Grade 9-C", photo: "" },
];

const Index = () => {
  const [step, setStep] = useState<Step>("waiting");
  const [progress, setProgress] = useState(0);
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);
  const [healthData, setHealthData] = useState<HealthData>({
    heartRate: 0,
    oxygenLevel: 0,
    temperature: 0,
  });

  // Simulate RFID tap after 3 seconds
  useEffect(() => {
    if (step === "waiting") {
      const timer = setTimeout(() => {
        const randomStudent = mockStudents[Math.floor(Math.random() * mockStudents.length)];
        setCurrentStudent(randomStudent);
        setStep("pulse");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  // Simulate pulse oximeter reading
  useEffect(() => {
    if (step === "pulse") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            // Generate realistic readings
            setHealthData((data) => ({
              ...data,
              heartRate: Math.floor(Math.random() * 30) + 70, // 70-100 BPM
              oxygenLevel: Math.floor(Math.random() * 5) + 96, // 96-100%
            }));
            setTimeout(() => setStep("temperature"), 1000);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);

  // Simulate temperature reading
  useEffect(() => {
    if (step === "temperature") {
      setProgress(0);
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            // Generate realistic temperature
            setHealthData((data) => ({
              ...data,
              temperature: Number((Math.random() * 1.5 + 36.0).toFixed(1)), // 36.0-37.5°C
            }));
            setTimeout(() => setStep("results"), 1000);
            return 100;
          }
          return prev + 5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step]);

  const handleReset = () => {
    setStep("waiting");
    setProgress(0);
    setCurrentStudent(null);
    setHealthData({
      heartRate: 0,
      oxygenLevel: 0,
      temperature: 0,
    });
  };

  return (
    <>
      {step === "waiting" && <WaitingScreen />}
      {step === "pulse" && (
        <PulseOximeterStep
          progress={progress}
          heartRate={progress >= 50 ? healthData.heartRate : undefined}
          oxygenLevel={progress >= 50 ? healthData.oxygenLevel : undefined}
        />
      )}
      {step === "temperature" && (
        <TemperatureStep
          progress={progress}
          temperature={progress >= 50 ? healthData.temperature : undefined}
        />
      )}
      {step === "results" && currentStudent && (
        <ResultsDisplay
          student={currentStudent}
          healthData={healthData}
          onReset={handleReset}
        />
      )}
    </>
  );
};

export default Index;
