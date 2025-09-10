import React from 'react';
import { User, UserRole } from '../types';
import { HomeIcon, TimetableIcon, AssignmentIcon, AttendanceIcon, ResultsIcon, LogoutIcon, UsersIcon, FeeIcon, CalendarIcon, AnnouncementIcon } from '../components/icons';
import StudentDashboard from './dashboard/StudentDashboard';
import TeacherDashboard from './dashboard/TeacherDashboard';
import ParentDashboard from './dashboard/ParentDashboard';
import AdminDashboard from './dashboard/AdminDashboard';
import { READ_FOUNDATION_LOGO_CIRCLE } from '../constants';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const SIDEBAR_LINKS = {
  [UserRole.Student]: [
    { name: 'Dashboard', icon: HomeIcon },
    { name: 'Timetable', icon: TimetableIcon },
    { name: 'Assignments', icon: AssignmentIcon },
    { name: 'Attendance', icon: AttendanceIcon },
    { name: 'Results', icon: ResultsIcon },
  ],
  [UserRole.Teacher]: [
    { name: 'Dashboard', icon: HomeIcon },
    { name: 'Attendance', icon: AttendanceIcon },
    { name: 'Assignments', icon: AssignmentIcon },
    { name: 'Announcements', icon: AnnouncementIcon },
  ],
  [UserRole.Parent]: [
    { name: 'Dashboard', icon: HomeIcon },
    { name: 'Attendance', icon: AttendanceIcon },
    { name: 'Results', icon: ResultsIcon },
    { name: 'Fee Payment', icon: FeeIcon },
  ],
  [UserRole.Admin]: [
    { name: 'Dashboard', icon: HomeIcon },
    { name: 'Manage Users', icon: UsersIcon },
    { name: 'Fee Collection', icon: FeeIcon },
    { name: 'Events Calendar', icon: CalendarIcon },
    { name: 'Broadcast', icon: AnnouncementIcon },
  ],
};

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const navLinks = SIDEBAR_LINKS[user.role];

  const renderDashboard = () => {
    switch (user.role) {
      case UserRole.Student:
        return <StudentDashboard user={user} />;
      case UserRole.Teacher:
        return <TeacherDashboard user={user} />;
      case UserRole.Parent:
        return <ParentDashboard user={user} />;
      case UserRole.Admin:
        return <AdminDashboard user={user} />;
      default:
        return <div>Invalid Role</div>;
    }
  };

  return (
    <div className="flex h-screen text-gray-800">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white/80 shadow-lg flex flex-col backdrop-blur-lg border-r border-white/30">
        <div className="h-20 flex items-center justify-center border-b border-white/30">
          <img src={READ_FOUNDATION_LOGO_CIRCLE} alt="READ Foundation Logo" className="h-14 w-14 rounded-full" />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href="#"
              className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-colors duration-200 ${
                index === 0 ? 'bg-read-green-100 text-read-green-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <link.icon className="w-5 h-5 mr-3" />
              {link.name}
            </a>
          ))}
        </nav>
        <div className="px-4 py-4 border-t border-white/30">
          <button
            onClick={onLogout}
            className="flex items-center w-full px-4 py-2.5 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <LogoutIcon className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white/80 shadow-sm flex items-center justify-between px-8 backdrop-blur-lg border-b border-white/30">
            <h1 className="text-2xl font-bold text-gray-800">{user.role} Dashboard</h1>
            <div className="flex items-center space-x-4">
                <div className="text-right">
                    <p className="font-semibold text-gray-700">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.role}</p>
                </div>
                <img src={user.avatar} alt="User Avatar" className="w-12 h-12 rounded-full border-2 border-read-green-500" />
            </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-8">
          {renderDashboard()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;