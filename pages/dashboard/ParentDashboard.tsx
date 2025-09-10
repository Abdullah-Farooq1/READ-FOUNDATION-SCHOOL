
import React from 'react';
import { User, Fee } from '../../types';
import Card from '../../components/Card';
import { MOCK_ATTENDANCE, MOCK_PERFORMANCE, MOCK_USERS, MOCK_FEES } from '../../constants';
import { AttendanceIcon, ResultsIcon, FeeIcon } from '../../components/icons';
import { UserRole } from '../../types';

interface ParentDashboardProps {
  user: User;
}

const getFeeStatusBadge = (status: Fee['status']) => {
    switch(status) {
        case 'Paid': return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">{status}</span>;
        case 'Due': return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-200 rounded-full">{status}</span>;
        case 'Overdue': return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-200 rounded-full">{status}</span>;
    }
}

const ParentDashboard: React.FC<ParentDashboardProps> = ({ user }) => {
    const child = MOCK_USERS[UserRole.Student].find(s => s.id === user.childId);

    const presentDays = MOCK_ATTENDANCE.filter(a => a.status === 'Present').length;
    const totalDays = MOCK_ATTENDANCE.length;
    const attendancePercentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : '0';

    const averageScore = MOCK_PERFORMANCE.reduce((acc, p) => acc + p.score, 0) / MOCK_PERFORMANCE.length;

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Welcome, {user.name}!</h2>
            <p className="text-lg text-gray-600 mb-6">Viewing dashboard for <span className="font-bold text-read-green-700">{child?.name}</span></p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <Card title="Attendance Summary" icon={<AttendanceIcon />}>
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="text-5xl font-bold text-read-green-600">{attendancePercentage}%</div>
                        <p className="text-gray-600 mt-2">Monthly Attendance</p>
                        <p className="text-sm text-gray-400">({presentDays}/{totalDays} days present)</p>
                    </div>
                </Card>

                <Card title="Overall Performance" icon={<ResultsIcon />}>
                    <div className="flex flex-col items-center justify-center h-full">
                        <div className="text-5xl font-bold text-blue-600">{averageScore.toFixed(1)}%</div>
                        <p className="text-gray-600 mt-2">Average Score</p>
                        <p className="text-sm text-gray-400">(Across all subjects)</p>
                    </div>
                </Card>

                <Card title="Teacher's Note">
                    <p className="text-gray-700 italic">"{child?.name.split(' ')[0]} is a bright student and shows great participation in class activities. Keep up the excellent work!"</p>
                    <p className="text-right mt-4 font-semibold text-sm text-gray-500">- Ms. Fatima</p>
                </Card>

                <div className="lg:col-span-3">
                    <Card title="Fee Status" icon={<FeeIcon />}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Month</th>
                                        <th scope="col" className="px-6 py-3">Amount (PKR)</th>
                                        <th scope="col" className="px-6 py-3">Due Date</th>
                                        <th scope="col" className="px-6 py-3">Status</th>
                                        <th scope="col" className="px-6 py-3">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_FEES.map(fee => (
                                        <tr key={fee.id} className="bg-white border-b hover:bg-gray-50">
                                            <th scope="row" className="px-6 py-4 font-medium text-gray-900">{fee.month}</th>
                                            <td className="px-6 py-4">{fee.amount.toLocaleString()}</td>
                                            <td className="px-6 py-4">{fee.dueDate}</td>
                                            <td className="px-6 py-4">{getFeeStatusBadge(fee.status)}</td>
                                            <td className="px-6 py-4">
                                                {fee.status !== 'Paid' ? (
                                                     <button className="px-3 py-1 text-xs font-medium text-white bg-read-green-600 rounded-md hover:bg-read-green-700">Pay Now</button>
                                                ) : (
                                                    <span className="text-gray-400">Paid</span>
                                                )}
                                            </td>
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

export default ParentDashboard;
