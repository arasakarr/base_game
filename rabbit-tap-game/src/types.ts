// Define TypeScript interfaces for our game

export interface Player {
  id: string;
  name: string;
  score: number;
}

export interface GameState {
  screen: 'menu' | 'tapping' | 'leaderboard' | 'checkin';
  score: number;
  multiplier: number;
  checkins: number;
  lastCheckinDate: string | null;
  leaderboard: Player[];
}

export interface CheckInData {
  userId: string;
  checkins: number;
  lastCheckinDate: string | null;
  multiplier: number;
}