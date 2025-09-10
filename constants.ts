import { User, UserRole, ClassSession, Assignment, AttendanceRecord, StudentPerformance, Fee, SchoolEvent } from './types';

export const READ_FOUNDATION_LOGO_CIRCLE = 'data:image/jpeg;base64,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GxnZiqPk4APIgjmRXJqVvhyWw2i9fMJ5MVcsTW3h9T4f8Ata7GpdLd8Us+JNdqAFl+yRllHQE7zj8a1/t52vs+2HDNnE4bBcxx2V6zyJMgj83aqFcbSQBjJ515VSujHzZreLy3277zPCnHw6Ums1jt22juUpSuU6ZSlKBSlKBX0f8AY5214LxvhnEbGytRbcVSRpbwB2JlyqoGyflbAA5YH2cc8mvC/s2bT7M7O3XEl2sF00slrGsb2zRsykSMQQHYYBBHI59K1n9mDtvwvs5xHiQ4w7wQXsKIs6oXCMjElWC5bBDHIAPIdK6skTXNEx2iY38e3t+zGkxeiYnvMxv49/7fVtfPv2e/+Abbf9u3+UV3bYntRwLtO1wuyd/LcNabDP3kTxbA+7b9oDOfkbpxjHrxwf7Pf/gG23/bt/lFXw7VzT+0f5M5O9MV/tP8Al0ulKVodApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlApSlB/9k=';


export const MOCK_USERS: Record<UserRole, User[]> = {
  [UserRole.Student]: [
    { id: 's1', name: 'Ahmed Ali', role: UserRole.Student, avatar: 'https://picsum.photos/seed/ahmed/100/100' },
  ],
  [UserRole.Teacher]: [
    { id: 't1', name: 'Ms. Fatima', role: UserRole.Teacher, avatar: 'https://picsum.photos/seed/fatima/100/100' },
  ],
  [UserRole.Parent]: [
    { id: 'p1', name: 'Mr. Khan', role: UserRole.Parent, childId: 's1', avatar: 'https://picsum.photos/seed/khan/100/100' },
  ],
  [UserRole.Admin]: [
    { id: 'a1', name: 'Admin', role: UserRole.Admin, avatar: 'https://picsum.photos/seed/admin/100/100' },
  ],
};

export const MOCK_TIMETABLE: ClassSession[] = [
  { id: 'c1', subject: 'Mathematics', teacher: 'Mr. Jameel', time: '08:00 - 09:00', day: 'Monday' },
  { id: 'c2', subject: 'English', teacher: 'Ms. Fatima', time: '09:00 - 10:00', day: 'Monday' },
  { id: 'c3', subject: 'Science', teacher: 'Mr. Haris', time: '10:15 - 11:15', day: 'Monday' },
  { id: 'c4', subject: 'Urdu', teacher: 'Ms. Ayesha', time: '08:00 - 09:00', day: 'Tuesday' },
  { id: 'c5', subject: 'History', teacher: 'Mr. Bilal', time: '09:00 - 10:00', day: 'Tuesday' },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: 'a1', title: 'Algebra Chapter 5', subject: 'Mathematics', dueDate: '2024-08-15', submitted: true, grade: 'A+' },
  { id: 'a2', title: 'Essay on "My Hero"', subject: 'English', dueDate: '2024-08-18', submitted: false },
  { id: 'a3', title: 'Photosynthesis Diagram', subject: 'Science', dueDate: '2024-8-20', submitted: false },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
    { date: '2024-07-01', status: 'Present' },
    { date: '2024-07-02', status: 'Present' },
    { date: '2024-07-03', status: 'Absent' },
    { date: '2024-07-04', status: 'Present' },
    { date: '2024-07-05', status: 'Present' },
];

export const MOCK_PERFORMANCE: StudentPerformance[] = [
    { subject: 'Mathematics', score: 92 },
    { subject: 'English', score: 85 },
    { subject: 'Science', score: 88 },
    { subject: 'Urdu', score: 95 },
    { subject: 'History', score: 78 },
];

export const MOCK_FEES: Fee[] = [
  { id: 'f1', month: 'June', amount: 2500, status: 'Paid', dueDate: '2024-06-10'},
  { id: 'f2', month: 'July', amount: 2500, status: 'Paid', dueDate: '2024-07-10'},
  { id: 'f3', month: 'August', amount: 2500, status: 'Due', dueDate: '2024-08-10'},
];

export const MOCK_EVENTS: SchoolEvent[] = [
  { id: 'e1', title: 'Summer Vacation', date: '2024-07-15', type: 'Holiday' },
  { id: 'e2', title: 'Mid-Term Exams', date: '2024-08-25', type: 'Exam' },
  { id: 'e3', title: 'Annual Sports Day', date: '2024-09-10', type: 'Event' },
];