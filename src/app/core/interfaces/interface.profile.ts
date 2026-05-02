export interface UserProfile {
  name: string;
  lastname: string;
  email: string;
  phone?: string;
  avatar?: string | null;
  birthDate?: string;
  occupation?: string;
  company?: string;
  monthlyIncome?: number | null;
  dependents?: string;
  city?: string;
  state?: string;
  country?: string;
  currency: string;
  monthlyBudget?: number | null;
  financialGoals?: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  weeklyReports: boolean;
  monthlyReports: boolean;
  theme: 'light' | 'dark';
  language: 'pt-BR' | 'en-US';
}
