'use client';

import React, { useState } from 'react';
import { ChevronDown, User, BookOpen, Calendar, FileText, ClipboardList, Award, CreditCard, Library, GraduationCap, Menu } from 'lucide-react';

export default function StudentInfoSystem() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedPage, setSelectedPage] = useState('Dashboard');

  const menuItems = [
    {
      name: 'Profile',
      icon: User,
      subItems: []
    },
    {
      name: 'Course',
      icon: BookOpen,
      subItems: ['Course Modules', 'Course Materials']
    },
    {
      name: 'Lectures',
      icon: Calendar,
      subItems: []
    },
    {
      name: 'Exams',
      icon: FileText,
      subItems: ['Schedules', 'Admissions', 'Submissions']
    },
    {
      name: 'Assignments',
      icon: ClipboardList,
      subItems: ['Schedules', 'Submissions', 'Request Mitigation', 'View Mitigation']
    },
    {
      name: 'Results',
      icon: Award,
      subItems: ['Exams', 'Assignments', 'Final Results']
    },
    {
      name: 'Payments',
      icon: CreditCard,
      subItems: ['Make Payments', 'View Payments', 'Upload Payment Receipt', 'Penalty']
    },
    {
      name: 'Library',
      icon: Library,
      subItems: ['Reserve Books', 'Manage Reservations']
    },
    {
      name: 'Graduation',
      icon: GraduationCap,
      subItems: ['Schedule', 'Registration', 'Photos', 'Summary']
    },
    {
      name: 'Other',
      icon: Menu,
      subItems: ['Evaluation', 'Letters', 'Noticeboard', 'Vacancies', 'Call Center', 'Message', 'Logout']
    }
  ];

  const handleMenuClick = (menuName) => {
    if (activeMenu === menuName) {
      setActiveMenu(null);
    } else {
      setActiveMenu(menuName);
    }
  };

  const handlePageSelect = (pageName) => {
    setSelectedPage(pageName);
    setActiveMenu(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Banner */}
      <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-lg">
                <GraduationCap className="w-10 h-10 text-blue-900" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Student Information System</h1>
                <p className="text-blue-200 mt-1 text-sm">Academic Portal & Management</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <p className="text-sm text-blue-200">Welcome,</p>
                <p className="font-semibold text-lg">John Doe</p>
                <p className="text-xs text-blue-300">Student ID: 2024001</p>
              </div>
              <div className="w-12 h-12 bg-blue-700 rounded-full flex items-center justify-center">
                <User className="w-7 h-7" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Bar */}
      <nav className="bg-white border-b-2 border-blue-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center space-x-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const hasSubItems = item.subItems.length > 0;
              const isActive = activeMenu === item.name;

              return (
                <div key={item.name} className="relative group">
                  <button
                    onClick={() => hasSubItems ? handleMenuClick(item.name) : handlePageSelect(item.name)}
                    className={`flex items-center space-x-2 px-4 py-4 text-sm font-medium transition-colors duration-200 ${
                      selectedPage === item.name || isActive
                        ? 'text-blue-900 bg-blue-50 border-b-2 border-blue-900'
                        : 'text-gray-700 hover:text-blue-900 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                    {hasSubItems && (
                      <ChevronDown className={`w-4 h-4 transition-transform ${isActive ? 'rotate-180' : ''}`} />
                    )}
                  </button>

                  {/* Dropdown Menu */}
                  {hasSubItems && isActive && (
                    <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-b-lg shadow-lg z-50">
                      {item.subItems.map((subItem) => (
                        <button
                          key={subItem}
                          onClick={() => handlePageSelect(subItem)}
                          className="block w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-900 transition-colors first:rounded-t-lg last:rounded-b-lg"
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
      </nav>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 min-h-96">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">{selectedPage}</h2>
          <div className="border-t-2 border-blue-100 pt-6">
            <p className="text-gray-600">
              Welcome to the {selectedPage} section. Content for this section will be displayed here.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-4 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <GraduationCap className="w-5 h-5 mr-2" />
                About SIS
              </h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                A comprehensive student information system designed to streamline academic management and enhance the learning experience.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Academic Calendar</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Student Handbook</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Faculty Directory</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Campus Map</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Technical Support</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">FAQs</a></li>
                <li><a href="#" className="text-blue-200 hover:text-white transition-colors">Contact Us</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-blue-200">
                <li>Email: info@universityname.ac.edu.lk</li>
                <li>Phone: +94 (011) 123-4567</li>
                <li>Address: 123 University Ave</li>
                <li>Opening Hours: Mon-Fri, 8AM-5PM</li>
              </ul>
            </div>
          </div>

          {/* Dashed Line Separator */}
          <div className="border-t-2 border-dashed border-blue-400 my-6"></div>

          {/* Bottom Footer */}
          <div className="flex items-center justify-between text-sm text-blue-200">
            <p>&copy; 2025 REALEVO Digital Development. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}