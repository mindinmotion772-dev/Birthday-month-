export interface NotificationToast {
  id: string;
  message: string;
  icon?: string;
  type?: 'info' | 'success' | 'warning' | 'cat';
}

export type ActiveSection = 'landing' | 'dashboard';

export type AmbientSound = 'none' | 'piano' | 'wind' | 'bells' | 'purr';

export interface SurpriseMessage {
  text: string;
  emoji: string;
  achievement?: string;
}

export interface BillaState {
  mood: 'happy' | 'sleepy' | 'playful' | 'purring' | 'curious';
  isSleeping: boolean;
  isStretching: boolean;
  eyeAngle: number;
  message: string;
}
