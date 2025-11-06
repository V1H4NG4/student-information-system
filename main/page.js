'use client';

import React, { useState } from 'react';
import { User, Lock, Eye, EyeOff, Shield, GraduationCap } from 'lucide-react';

export default function StaffLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [consoleLines, setConsoleLines] = useState([]);
  const [currentLine, setCurrentLine] = useState('');
  const [lineIndex, setLineIndex] = useState(0);

  const consoleMessages = [
    'System initializing...',
    'Loading security protocols...',
    'Verifying authentication modules...',
    'Database connection: ACTIVE',
    'Firewall status: PROTECTED',
    'Session manager: RUNNING',
    'Encryption: AES-256 ENABLED',
    'Monitoring access logs...',
    'Student records: SYNCHRONIZED',
    'Course database: ONLINE',
    'Grade system: OPERATIONAL',
    'Staff directory: UPDATED',
    'Backup systems: STANDBY',
    'Network security: OPTIMAL',
    'All systems operational',
  ];

  React.useEffect(() => {
    const message = consoleMessages[lineIndex % consoleMessages.length];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      if (charIndex < message.length) {
        setCurrentLine(message.slice(0, charIndex + 1));
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setConsoleLines(prev => {
            const newLines = [...prev, message];
            return newLines.slice(-5);
          });
          setCurrentLine('');
          setLineIndex(prev => prev + 1);
        }, 200);
      }
    }, 15);

    return () => clearInterval(typeInterval);
  }, [lineIndex]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Staff login attempted with:', { username, password });
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.6); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .float-1 { animation: float 6s ease-in-out infinite; }
        .float-2 { animation: float-delayed 7s ease-in-out infinite; }
        .float-3 { animation: float 8s ease-in-out infinite 1s; }
        .float-slow { animation: float-slow 5s ease-in-out infinite; }
        .glow-pulse { animation: glow-pulse 3s ease-in-out infinite; }
        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          background-size: 1000px 100%;
          animation: shimmer 3s infinite;
        }
        .fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .glass-effect {
          background: rgba(30, 41, 59, 0.4);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        @keyframes cursor-blink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .cursor-blink {
          animation: cursor-blink 1s infinite;
        }
      `}</style>

      {/* Mini Console - Upper Left Corner */}
      <div className="absolute top-4 left-4 z-20 w-72 rounded-lg overflow-hidden">
        <div className="bg-slate-900 px-3 py-1.5 border border-slate-700 rounded-t-lg flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs text-slate-400 font-mono"> System Console</span>
        </div>
        <div className="bg-transparent p-3 font-mono text-xs h-32 overflow-hidden">
          <div className="space-y-0">
            {consoleLines.map((line, i) => (
              <div key={i} className="text-white leading-tight">{line}</div>
            ))}
            <div className="text-white leading-tight">
              {currentLine}
              <span className="cursor-blink">▊</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circles */}
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl float-1"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl float-2"></div>
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl float-3"></div>
        
        {/* Floating books */}
        <div className="absolute top-32 left-1/4 float-1">
          <div className="w-16 h-20 bg-gradient-to-br from-blue-400/20 to-blue-600/20 rounded-lg transform rotate-12 glow-pulse"></div>
        </div>
        <div className="absolute bottom-40 right-1/4 float-2">
          <div className="w-20 h-24 bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-lg transform -rotate-12 glow-pulse"></div>
        </div>
        <div className="absolute top-1/3 right-1/3 float-3">
          <div className="w-14 h-18 bg-gradient-to-br from-cyan-400/20 to-cyan-600/20 rounded-lg transform rotate-6 glow-pulse"></div>
        </div>
        
        {/* Floating graduation caps */}
        <div className="absolute top-1/4 left-1/2 float-slow">
          <GraduationCap className="w-12 h-12 text-blue-400/30" />
        </div>
        <div className="absolute bottom-1/3 left-1/4 float-1" style={{animationDelay: '1s'}}>
          <GraduationCap className="w-10 h-10 text-purple-400/30" />
        </div>
        <div className="absolute top-2/3 right-1/4 float-2" style={{animationDelay: '2s'}}>
          <GraduationCap className="w-14 h-14 text-cyan-400/30" />
        </div>
        
        {/* Floating shields - fully shaded */}
        <div className="absolute bottom-1/4 left-1/3 float-2" style={{animationDelay: '1.5s'}}>
          <Shield className="w-14 h-14 text-blue-500/40 drop-shadow-lg" fill="currentColor" />
        </div>
        <div className="absolute top-1/2 right-1/4 float-3" style={{animationDelay: '0.5s'}}>
          <Shield className="w-12 h-12 text-cyan-500/40 drop-shadow-lg" fill="currentColor" />
        </div>
        
        {/* Academic dots pattern */}
        <div className="absolute top-1/2 left-1/4 grid grid-cols-3 gap-4 float-slow">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-blue-400/20 rounded-full"></div>
          ))}
        </div>
        <div className="absolute top-1/3 right-1/3 grid grid-cols-3 gap-4 float-1">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-purple-400/20 rounded-full"></div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
        <div className="w-full max-w-md fade-in-up">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
              Access the Control Center
            </h1>
            <p className="text-blue-200">For staff & administratives use only.</p>
          </div>

          {/* Login Card */}
          <div className="glass-effect rounded-2xl shadow-2xl p-8 relative overflow-hidden">
            {/* Shimmer effect overlay */}
            <div className="absolute inset-0 shimmer pointer-events-none"></div>
            
            <div className="relative space-y-6">
              {/* Username Field */}
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-blue-100 mb-2">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-blue-400" />
                  </div>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="block w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your staff ID"
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-blue-100 mb-2">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-blue-400" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full pl-12 pr-12 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5 text-blue-400 hover:text-white transition-colors" />
                    ) : (
                      <Eye className="h-5 w-5 text-blue-400 hover:text-white transition-colors" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center text-blue-200 cursor-pointer">
                  <input type="checkbox" className="mr-2 rounded border-slate-700 bg-slate-900/50" />
                  Remember me
                </label>
                <button type="button" className="text-blue-400 hover:text-blue-300 transition-colors">
                  Forgot password?
                </button>
              </div>

              {/* Login Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 px-4 rounded-xl font-semibold hover:from-white hover:to-blue-300 hover:text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 transform transition-all duration-200 active:scale-[0.98] shadow-lg hover:shadow-blue-500/50"
              >
                Access
              </button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-slate-800/50 text-slate-400">Secure Access</span>
                </div>
              </div>

              {/* Security Notice */}
              <div className="text-center text-xs text-slate-400">
                <p>🔒 Authorized personnel only</p>
                <p className="mt-1">All access attempts are monitored and logged</p>
              </div>
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-6 text-center">
            <p className="text-sm text-blue-300">
              Need assistance? Contact IT Support at{' '}
              <span className="text-blue-400 hover:text-blue-300 cursor-pointer">support@university.ac.edu.lk</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}