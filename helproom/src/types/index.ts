export interface Psychologist {
  id: string;
  login: string;
  password_hash?: string;
  subscription_type: 'none' | 'one_time' | 'monthly';
  subscription_end_date: string | null;
  sessions_used: number;
  max_sessions: number;
  created_at: string;
}
