
export interface TreeState {
  id: string;
  name: string;
  growth: number; // 0 to 100
  isWithered: boolean;
  witheredAt: number | null; // Timestamp of when it withered
}

export interface Settings {
  growthThreshold: number; // dB below which trees grow
  witherThreshold: number; // dB above which trees wither
  recoveryTime: number;    // seconds of silence needed to recover
}
