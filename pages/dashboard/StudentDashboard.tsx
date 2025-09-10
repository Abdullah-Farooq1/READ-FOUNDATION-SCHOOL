
import React from 'react';
import { User } from '../../types';
import Card from '../../components/Card';
import { MOCK_ASSIGNMENTS, MOCK_TIMETABLE, MOCK_ATTENDANCE } from '../../constants';
import { TimetableIcon, AssignmentIcon, AttendanceIcon } from '../../components/icons';

interface StudentDashboardProps {
  user: User;
}

const getStatusBadge = (submitted: boolean, grade?: string) => {
    if (grade) return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">Graded: {grade}</span>;
    if (submitted) return <span className="px-2 py-1 text-xs font-semibold text-blue-800 bg-blue-200 rounded-full">Submitted</span>;
    return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-200 rounded-full">Pending</span>;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ user }) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' }) as any;
    const todaysClasses = MOCK_TIMETABLE.filter(c => c.day === today);
    const pendingAssignments = MOCK_ASSIGNMENTS.filter(a => !a.submitted);

    const presentDays = MOCK_ATTENDANCE.filter(a => a.status === 'Present').length;
    const totalDays = MOCK_ATTENDANCE.length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : '0';

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Welcome, {user.name.split(' ')[0]}!</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Today's Classes */}
                <div className="lg:col-span-2">
                    <Card title="Today's Classes" icon={<TimetableIcon />}>
                        {todaysClasses.length > 0 ? (
                            <ul className="space-y-3">
                                {todaysClasses.map(c => (
                                    <li key={c.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-bold text-gray-800">{c.subject}</p>
                                            <p className="text-sm text-gray-500">{c.teacher}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-read-green-600">{c.time}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500">No classes scheduled for today.</p>
                        )}
                    </Card>
                </div>
                
                {/* Attendance Summary */}
                <Card title="Attendance" icon={<AttendanceIcon />}>
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="text-5xl font-bold text-read-green-600">{attendancePercentage}%</div>
                        <p className="text-gray-600 mt-2">Monthly Attendance</p>
                        <p className="text-sm text-gray-400">({presentDays}/{totalDays} days present)</p>
                    </div>
                </Card>
                
                {/* Assignments */}
                <div className="lg:col-span-3">
                    <Card title="Assignments" icon={<AssignmentIcon />}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Title</th>
                                        <th scope="col" className="px-6 py-3">Subject</th>
                                        <th scope="col" className="px-6 py-3">Due Date</th>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_ASSIGNMENTS.map(a => (
                                        <tr key={a.id} className="bg-white border-b hover:bg-gray-50">
                                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">{a.title}</th>
                                            <td className="px-6 py-4">{a.subject}</td>
                                            <td className="px-6 py-4">{a.dueDate}</td>
                                            <td className="px-6 py-4">{getStatusBadge(a.submitted, a.grade)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
