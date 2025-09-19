export interface Habit {
  id?: string;
  title: string;
  description?: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  completedDates: string[]; // dates in YYYY-MM-DD format
  userId: string;
  createdAt: Date;
  streak?: number; // текущая серия выполнений
  lastCompleted?: Date; // последнее выполнение
}

export interface User {
  id: string;
  email: string;
  displayName: string;
}