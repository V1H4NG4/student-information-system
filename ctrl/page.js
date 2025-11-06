'use client';

import React, { useState } from 'react';
import { 
  BookOpen, Users, GraduationCap, FileText, ClipboardList, 
  Award, Library, CreditCard, Calendar, Bell, MessageSquare, 
  Star, LogOut, ChevronDown, Menu, X, Home, BarChart3
} from 'lucide-react';

export default function StaffDashboard() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    {
      id: 'courses',
      label: 'Courses',
      icon: BookOpen,
      submenu: ['Create Courses', 'Other Options', 'Find']
    },
    {
      id: 'batches',
      label: 'Batches',
      icon: Users,
      submenu: ['Create Batch', 'Other Options', 'Find']
    },
    {
      id: 'student',
      label: 'Student',
      icon: GraduationCap,
      submenu: ['Enroll', 'Other Options', 'Find']
    },
    {
      id: 'exams',
      label: 'Exams',
      icon: FileText,
      submenu: ['Add Schedule', 'Add Admission', 'Get Submissions']
    },
    {
      id: 'assignments',
      label: 'Assignments',
      icon: ClipboardList,
      submenu: ['Add Assignments', 'Get Submissions']
    },
    {
      id: 'results',
      label: 'Add Results',
      icon: Award,
      submenu: ['Exam', 'Assignment', 'Final']
    },
    {
      id: 'library',
      label: 'Library',
      icon: Library,
      submenu: ['View Requests', 'Feedback']
    },
    {
      id: 'payments',
      label: 'Payments',
      icon: CreditCard,
      submenu: ['View Receipts']
    },
    {
      id: 'graduation',
      label: 'Graduation',
      icon: Calendar,
      submenu: ['Add Ceremony', 'Upload Photos']
    },
    {
      id: 'other',
      label: 'Other',
      icon: Menu,
      submenu: ['Notifications', 'Evaluation', 'Messages', 'Logout']
    }
  ];

  const stats = [
    { label: 'Total Students', value: '1,247', change: '+12%', icon: GraduationCap, color: 'blue' },
    { label: 'Active Courses', value: '43', change: '+3', icon: BookOpen, color: 'cyan' },
    { label: 'Pending Exams', value: '8', change: 'This Week', icon: FileText, color: 'indigo' },
    { label: 'Library Requests', value: '24', change: '+5 Today', icon: Library, color: 'purple' }
  ];

  const recentActivity = [
    { action: 'New student enrolled', course: 'Computer Science - Batch 2024', time: '5 min ago' },
    { action: 'Exam schedule updated', course: 'Data Structures - Midterm', time: '23 min ago' },
    { action: 'Assignment submitted', course: 'Database Systems - Assignment 3', time: '1 hour ago' },
    { action: 'Payment received', course: 'Student ID: ST2024-1045', time: '2 hours ago' },
    { action: 'Library book requested', course: 'Introduction to Algorithms', time: '3 hours ago' }
  ];

  const toggleMenu = (menuId) => {
    setActiveMenu(activeMenu === menuId ? null : menuId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-white">
      <style>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.8; }
        }
        .slide-down {
          animation: slide-down 0.2s ease-out;
        }
        .fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
      `}</style>

      {/* Banner Space - Desktop Only */}
      <div className="hidden lg:block bg-gradient-to-r from-[#0047AB] to-[#003153] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className='realtive'>

            {/* Date and Time - Top Right 
            <div className="absolute top-0 right-0 text-right">
              <div className="text-white/90 text-sm font-medium">
                {currentTime.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
              <div className="text-white text-xl font-bold">
                {currentTime.toLocaleTimeString('en-US', { 
                  hour: '2-digit', 
                  minute: '2-digit',
                  second: '2-digit'
                })}
              </div>
            </div>*/}

            <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                <img 
                    src="/remote.svg" 
                    alt="Remote Icon" 
                    className="w-24 h-24"
                    style={{ 
                    filter: 'invert(1) brightness(2)',
                    transform: 'rotate(-18deg)'
                    }}
                />
                <h1 className="text-4xl md:text-5xl font-bold text-white">Control Center</h1>
                </div>
            </div>
          </div> 
        </div>
      </div>

      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-blue-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo - Mobile Only */}
            <div className="flex items-center gap-3 lg:hidden">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Control Center</h1>
                <p className="text-xs text-slate-500">Staff Dashboard</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-1 w-full justify-center">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="relative">
                    <button
                      onClick={() => toggleMenu(item.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                        activeMenu === item.id
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                      <ChevronDown className={`w-3 h-3 transition-transform ${activeMenu === item.id ? 'rotate-180' : ''}`} />
                    </button>

                    {/* Dropdown */}
                    {activeMenu === item.id && (
                      <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl border border-blue-100 py-2 slide-down">
                        {item.submenu.map((subItem, idx) => (
                          <button
                            key={idx}
                            className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            {subItem}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-blue-100 fade-in">
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id}>
                    <button
                      onClick={() => toggleMenu(item.id)}
                      className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-slate-700 hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{item.label}</span>
                      </div>
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeMenu === item.id ? 'rotate-180' : ''}`} />
                    </button>
                    {activeMenu === item.id && (
                      <div className="ml-12 mt-2 space-y-1 slide-down">
                        {item.submenu.map((subItem, idx) => (
                          <button
                            key={idx}
                            className="block w-full text-left px-4 py-2 text-sm text-slate-600 hover:text-blue-600 transition-colors"
                          >
                            {subItem}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-[#0047AB] to-[#003153] rounded-2xl p-8 mb-8 text-white shadow-lg fade-in">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">Welcome back, Dr. Anderson</h2>
              <p className="text-blue-100">Here's what's happening with your institution today.</p>
            </div>
            <BarChart3 className="w-16 h-16 text-white/30" />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 text-${stat.color}-600`} />
                  </div>
                  <span className="text-sm font-medium text-green-600">{stat.change}</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</h3>
                <p className="text-sm text-slate-500">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="bg-white rounded-xl border border-blue-100 shadow-sm p-8 mb-8 fade-in min-h-[400px] flex items-center justify-center">
          <p className="text-slate-500 text-lg">System will be implemented here</p>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-xl border border-blue-100 shadow-sm fade-in">
          <div className="p-6 border-b border-blue-100">
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-blue-600" />
              <h3 className="text-lg font-bold text-slate-800">Notifications</h3>
            </div>
          </div>
          <div className="p-8 flex items-center justify-center min-h-[200px]">
            <p className="text-slate-500 text-lg">System will be implemented here</p>
          </div>
        </div>
      </main>

      {/* Click outside to close dropdown */}
      {activeMenu && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setActiveMenu(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#0047AB] to-[#003153] text-white border-t border-blue-100 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-white">Control Center</h3>
              </div>
              <p className="text-sm text-slate-400">
                Staff management system for efficient administration and academic operations.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-blue-600 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">System Status</a></li>
                <li><a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4">Contact Support</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Email: support@university.ac.edu.lk</li>
                <li>Phone: +94 11 234 5678</li>
                <li>Hours: Mon-Fri, 8:00 AM - 5:00 PM</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-blue-100 mt-8 pt-8 text-center text-sm text-white">
            <p>&copy; {new Date().getFullYear()} University Control Center. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}