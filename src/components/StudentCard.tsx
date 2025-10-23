import { User, Calendar, Hash, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StudentCardProps {
  name: string;
  id: string;
  grade: string;
  section?: string;
  dateOfBirth?: string;
}

export const StudentCard = ({ name, id, grade, section, dateOfBirth }: StudentCardProps) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <Card className="glass-card p-6 relative overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

      <div className="relative z-10">
        <div className="flex items-center gap-6 mb-6">
          {/* Avatar with gradient */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-2xl blur-lg opacity-50" />
            <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-primary via-primary-glow to-secondary flex items-center justify-center shadow-lg">
              <span className="text-4xl font-bold text-white">{initials}</span>
            </div>
          </div>

          {/* Student Info */}
          <div className="flex-1">
            <h3 className="text-3xl font-bold mb-1">{name}</h3>
            <div className="flex items-center gap-2 text-muted-foreground">
              <GraduationCap className="w-4 h-4" />
              <span className="text-lg">{grade}</span>
              {section && <span className="text-lg">• {section}</span>}
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
            <Hash className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-muted-foreground">Student ID</p>
              <p className="font-mono font-semibold">{id}</p>
            </div>
          </div>

          {dateOfBirth && (
            <div className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
              <Calendar className="w-5 h-5 text-secondary" />
              <div>
                <p className="text-xs text-muted-foreground">Date of Birth</p>
                <p className="font-semibold">{dateOfBirth}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
