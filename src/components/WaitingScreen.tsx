import { CreditCard } from "lucide-react";
import { Card } from "@/components/ui/card";

export const WaitingScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-br from-background via-primary/5 to-secondary/5 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pulse-slow" />
      </div>

      <Card className="glass-card w-full max-w-2xl p-12 text-center relative z-10">
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 rounded-full animate-ping" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full blur-xl opacity-50" />
            <div className="relative bg-gradient-to-br from-primary/20 to-secondary/20 p-8 rounded-full backdrop-blur-sm border-2 border-white/20">
              <CreditCard className="w-20 h-20 text-primary animate-pulse" />
            </div>
          </div>
        </div>
        
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-primary-glow to-secondary bg-clip-text text-transparent">
          Student Health Monitor
        </h1>
        
        <p className="text-2xl text-foreground mb-2 font-semibold">
          Please tap your RFID card
        </p>
        
        <p className="text-lg text-muted-foreground/70">
          Place your card near the scanner to begin health screening
        </p>

        <div className="mt-12 flex items-center justify-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-primary to-primary-glow rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="w-3 h-3 bg-gradient-to-r from-secondary to-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>

        <div className="mt-8 text-xs text-muted-foreground">
          Powered by AI Health Analytics
        </div>
      </Card>
    </div>
  );
};
