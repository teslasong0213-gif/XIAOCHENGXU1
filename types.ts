export interface BangsCode {
  id: number;
  name: string;
  key: string;
  description: string;
  statusText: string;
  emoji: string;
  badges: string[];
  gradient: string; // Tailwind gradient classes e.g., "from-amber-400 to-rose-400"
  textColor: string; // Tailwind text color class
  ruleDescription: string; // Details for scanning mock options
}

export interface UserCollection {
  collectedKeys: string[]; // key list of collected codes, e.g., ["morning_code", "commute_code"]
  totalScanCount: number;
  lastScanTime: string | null;
}

export type ViewType = 'home' | 'scan' | 'result' | 'album';
