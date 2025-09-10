
import React from 'react';
import { User, UserRole } from '../../types';
import Card from '../../components/Card';
import { MOCK_USERS, MOCK_FEES, MOCK_EVENTS } from '../../constants';
import { UsersIcon, FeeIcon, CalendarIcon } from '../../components/icons';

interface AdminDashboardProps {
  user: User;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user }) => {
    const totalStudents = MOCK_USERS[UserRole.Student].length;
    const totalTeachers = MOCK_USERS[UserRole.Teacher].length;
    const totalFeesCollected = MOCK_FEES.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);
    const totalFeesDue = MOCK_FEES.filter(f => f.status !== 'Paid').reduce((sum, f) => sum + f.amount, 0);

    const allUsers = [
        ...MOCK_USERS[UserRole.Student],
        ...MOCK_USERS[UserRole.Teacher],
        ...MOCK_USERS[UserRole.Parent]
    ];

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">School Administration</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <Card className="text-center">
                    <p className="text-4xl font-bold text-read-green-600">{totalStudents}</p>
                    <p className="text-gray-500 mt-1">Total Students</p>
                </Card>
                <Card className="text-center">
                    <p className="text-4xl font-bold text-read-green-600">{totalTeachers}</p>
                    <p className="text-gray-500 mt-1">Total Teachers</p>
                </Card>
                <Card className="text-center">
                    <p className="text-3xl font-bold text-blue-600">PKR {totalFeesCollected.toLocaleString()}</p>
                    <p className="text-gray-500 mt-1">Fees Collected (Month)</p>
                </Card>
                 <Card className="text-center">
                    <p className="text-3xl font-bold text-orange-500">PKR {totalFeesDue.toLocaleString()}</p>
                    <p className="text-gray-500 mt-1">Fees Outstanding</p>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card title="User Management" icon={<UsersIcon />}>
                        <div className="overflow-x-auto max-h-96">
                             <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50 sticky top-0">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Name</th>
                                        <th scope="col" className="px-6 py-3">Role</th>
                                        <th scope="col" className="px-6 py-3">ID</th>
                                        <th scope="col" className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {allUsers.map(u => (
                                        <tr key={u.id} className="bg-white border-b hover:bg-gray-50">
                                            <th scope="row" className="px-6 py-4 font-medium text-gray-900 flex items-center">
                                                <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full mr-3"/>
                                                {u.name}
                                            </th>
                                            <td className="px-6 py-4">{u.role}</td>
                                            <td className="px-6 py-4">{u.id}</td>
                                            <td className="px-6 py-4">
                                                <a href="#" className="font-medium text-read-green-600 hover:underline">Edit</a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>
                <div>
                    <Card title="School Calendar" icon={<CalendarIcon />}>
                        <ul className="space-y-4">
                            {MOCK_EVENTS.map(e => (
                                <li key={e.id} className="flex items-start">
                                    <div className="flex-shrink-0">
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${e.type === 'Holiday' ? 'bg-yellow-500' : e.type === 'Exam' ? 'bg-red-500' : 'bg-blue-500'}`}>
                                           {e.date.split('-')[2]}
                                        </div>
                                    </div>
                                    <div className="ml-4">
                                        <p className="font-semibold text-gray-800">{e.title}</p>
                                        <p className="text-sm text-gray-500">{e.date}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
