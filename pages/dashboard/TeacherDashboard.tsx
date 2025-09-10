
import React from 'react';
import { User } from '../../types';
import Card from '../../components/Card';
import { MOCK_ASSIGNMENTS, MOCK_TIMETABLE } from '../../constants';
import { TimetableIcon, AssignmentIcon, AnnouncementIcon } from '../../components/icons';

interface TeacherDashboardProps {
  user: User;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ user }) => {
    const ungradedAssignments = MOCK_ASSIGNMENTS.filter(a => a.submitted && !a.grade);

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Welcome, {user.name}!</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <Card title="Quick Stats" className="md:col-span-1">
                    <div className="space-y-4">
                        <div className="flex justify-between items-baseline">
                            <span className="text-gray-600">Total Classes Today</span>
                            <span className="text-2xl font-bold text-read-green-600">5</span>
                        </div>
                         <div className="flex justify-between items-baseline">
                            <span className="text-gray-600">Students in Your Classes</span>
                            <span className="text-2xl font-bold text-read-green-600">120</span>
                        </div>
                         <div className="flex justify-between items-baseline">
                            <span className="text-gray-600">Ungraded Assignments</span>
                            <span className="text-2xl font-bold text-orange-500">{ungradedAssignments.length}</span>
                        </div>
                    </div>
                </Card>

                <Card title="Upcoming Classes" icon={<TimetableIcon />} className="md:col-span-2">
                     <ul className="space-y-3">
                        {MOCK_TIMETABLE.slice(0,3).map(c => (
                            <li key={c.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-bold text-gray-800">{c.subject}</p>
                                    <p className="text-sm text-gray-500">Class 8-B</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-read-green-600">{c.time}</p>
                                    <p className="text-xs text-gray-400">{c.day}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </Card>

                <div className="lg:col-span-3">
                    <Card title="Create Announcement" icon={<AnnouncementIcon />}>
                        <textarea 
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-read-green-500 focus:border-read-green-500"
                            rows={3}
                            placeholder="Type your message for students and parents..."/>
                        <div className="mt-4 flex justify-end space-x-3">
                             <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Save as Draft</button>
                             <button className="px-4 py-2 text-sm font-medium text-white bg-read-green-600 rounded-md hover:bg-read-green-700">Send Announcement</button>
                        </div>
                    </Card>
                </div>

                <div className="lg:col-span-3">
                    <Card title="Assignment Overview" icon={<AssignmentIcon />}>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-500">
                                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">Title</th>
                                        <th scope="col" className="px-6 py-3">Subject</th>
                                        <th scope="col" className="px-6 py-3">Due Date</th>
                                        <th scope="col" className="px-6 py-3">Submissions</th>
                                        <th scope="col" className="px-6 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {MOCK_ASSIGNMENTS.map(a => (
                                        <tr key={a.id} className="bg-white border-b hover:bg-gray-50">
                                            <th scope="row" className="px-6 py-4 font-medium text-gray-900">{a.title}</th>
                                            <td className="px-6 py-4">{a.subject}</td>
                                            <td className="px-6 py-4">{a.dueDate}</td>
                                            <td className="px-6 py-4">25/30</td>
                                            <td className="px-6 py-4">
                                                <a href="#" className="font-medium text-read-green-600 hover:underline">View & Grade</a>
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

export default TeacherDashboard;
