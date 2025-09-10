
export enum UserRole {
  Student = 'Student',
  Teacher = 'Teacher',
  Parent = 'Parent',
  Admin = 'Admin',
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  // For parents, this would be their child's ID
  childId?: string; 
}

export interface ClassSession {
  id: string;
  subject: string;
  teacher: string;
  time: string; // e.g., "09:00 - 10:00"
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  submitted: boolean;
  grade?: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent' | 'Late';
}

export interface StudentPerformance {
  subject: string;
  score: number;
}

export interface Fee {
  id: string;
  month: string;
  amount: number;
  status: 'Paid' | 'Due' | 'Overdue';
  dueDate: string;
}

export interface SchoolEvent {
  id: string;
  title: string;
  date: string;
  type: 'Holiday' | 'Exam' | 'Event';
}
