
export interface FormData {
  name: string;
  email: string;
  dateTime: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  dateTime?: string;
  message?: string;
}

export interface NotificationState {
  show: boolean;
  message: string;
  type: 'success' | 'error';
}

export type Theme = 'light' | 'dark';

export interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}
