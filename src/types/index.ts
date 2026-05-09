export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "coach" | "admin";
  handicap?: number;
  createdAt: string;
}

export interface Lesson {
  id: string;
  coachId: string;
  studentId: string;
  scheduledAt: string;
  duration: number;
  status: "scheduled" | "completed" | "cancelled";
  notes?: string;
}

export interface SwingAnalysis {
  id: string;
  userId: string;
  videoUrl: string;
  analyzedAt: string;
  score?: number;
  feedback?: string[];
  keypoints?: Record<string, number[]>;
}

export interface ProgressRecord {
  id: string;
  userId: string;
  date: string;
  handicap?: number;
  metrics: {
    driverDistance?: number;
    fairwayHit?: number;
    girPercent?: number;
    puttsPerRound?: number;
  };
}
