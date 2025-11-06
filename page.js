'use client';

import React, { useState } from 'react';
import { GraduationCap, BookOpen, Laptop, Calculator, FlaskConical, Microscope, Atom, Library, Award, User, Lock, Eye, EyeClosed, FolderCode, MonitorCloud } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

 const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempted with:', { username, password });
  };

  const floatingIcons = [
  { Icon: GraduationCap, size: 'w-16 h-16', position: 'top-[10%] left-[8%]', rotation: 'rotate-12', delay: '0s', duration: '20s' },
  { Icon: MonitorCloud, size: 'w-10 h-10', position: 'top-[22%] left-[24%]', rotation: 'rotate-12', delay: '0s', duration: '20s' },
  { Icon: BookOpen, size: 'w-12 h-12', position: 'top-[27%] left-[15%]', rotation: '-rotate-6', delay: '2s', duration: '25s' },
  { Icon: Laptop, size: 'w-20 h-20', position: 'top-[15%] right-[10%]', rotation: 'rotate-[-15deg]', delay: '1s', duration: '22s' },
  { Icon: Calculator, size: 'w-10 h-10', position: 'top-[45%] left-[5%]', rotation: 'rotate-45', delay: '3s', duration: '18s' },
  { Icon: FlaskConical, size: 'w-14 h-14', position: 'top-[60%] left-[12%]', rotation: '-rotate-12', delay: '1.5s', duration: '24s' },
  { Icon: Microscope, size: 'w-16 h-16', position: 'top-[70%] right-[8%]', rotation: 'rotate-6', delay: '2.5s', duration: '21s' },
  { Icon: Atom, size: 'w-12 h-12', position: 'top-[37%] right-[24%]', rotation: '-rotate-45', delay: '0.5s', duration: '19s' },
  { Icon: Library, size: 'w-18 h-18', position: 'top-[50%] left-[20%]', rotation: 'rotate-12', delay: '3.5s', duration: '23s' },
  { Icon: Award, size: 'w-10 h-10', position: 'top-[53%] left-[81%]', rotation: '-rotate-6', delay: '1s', duration: '20s' },
  { Icon: BookOpen, size: 'w-14 h-14', position: 'top-[68%] right-[24%]', rotation: 'rotate-[-20deg]', delay: '2s', duration: '26s' },
  { Icon: FolderCode, size: 'w-12 h-12', position: 'top-[8%] right-[25%]', rotation: 'rotate-15', delay: '0s', duration: '22s' },
  { Icon: Calculator, size: 'w-16 h-16', position: 'top-[38%] left-[90%]', rotation: '-rotate-12', delay: '3s', duration: '20s' },
  { Icon: GraduationCap, size: 'w-14 h-14', position: 'top-[80%] left-[8%]', rotation: 'rotate-[-10deg]', delay: '2.5s', duration: '21s' },
];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden">
      {/* Animated Background Icons */}
      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map((item, index) => {
          const IconComponent = item.Icon;
          return (
            <div
              key={index}
              className={`absolute ${item.position} ${item.size} ${item.rotation} text-white opacity-10`}
              style={{
                animation: `float ${item.duration} ease-in-out infinite`,
                animationDelay: item.delay,
              }}
            >
              <IconComponent className="w-full h-full" />
            </div>
          );
        })}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.1;
          }
          25% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 0.15;
          }
          50% {
            transform: translateY(-40px) rotate(-5deg);
            opacity: 0.08;
          }
          75% {
            transform: translateY(-20px) rotate(3deg);
            opacity: 0.12;
          }
        }

        @keyframes wave {
          0% {
            transform: translateX(0) translateZ(0) scaleY(1);
          }
          50% {
            transform: translateX(-25%) translateZ(0) scaleY(0.8);
          }
          100% {
            transform: translateX(-50%) translateZ(0) scaleY(1);
          }
        }

        .animate-wave {
          animation: wave 10s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite;
        }

        .animate-wave-slow {
          animation: wave 15s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite;
        }

        .animate-wave-slower {
          animation: wave 20s cubic-bezier(0.36, 0.45, 0.63, 0.53) infinite;
        }
      `}</style>

      {/* Login Card - Centered */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Hey, welcome aboard!</h2>
            <p className="text-blue-200 text-sm">Here you can Login :)</p>
          </div>

          {/* Login Form */}
          <div className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-blue-100 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-blue-300" />
                </div>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3 bg-blue-950 border border-blue-700 rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  placeholder="Enter your username"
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
                  <Lock className="h-5 w-5 text-blue-300" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-12 pr-12 py-3 bg-blue-950 border border-blue-700 rounded-xl text-white placeholder-blue-300 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center"
                >
                  {showPassword ? (
                    <EyeClosed className="h-5 w-5 text-blue-300 hover:text-white transition-colors" />
                  ) : (
                    <Eye className="h-5 w-5 text-blue-300 hover:text-white transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-center">
              <button type="button" className="text-sm text-blue-200 hover:text-white transition-colors">
                Forgot your password?
              </button>
            </div>

            {/* Login Button */}
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-blue-400 to-blue-300 text-blue-900 py-3 px-4 rounded-xl font-semibold hover:from-blue-300 hover:to-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-blue-900 transform transition-all duration-200 active:scale-[0.98] shadow-lg"
            >
              LOGIN
            </button>
          </div>

          {/* Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-xs text-blue-300">
              If you have a trouble loging in, please contact the university administration immediately.
            </p>
          </div>
        </div>
      </div>

      {/* Wave Animation at Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-5">
        <svg
          className="relative block h-40 animate-wave-slower"
          style={{ width: '200%', minWidth: '200%' }}
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,50 C150,80 350,0 600,50 C850,100 1050,20 1200,50 C1350,80 1550,0 1800,50 C2050,100 2250,20 2400,50 L2400,120 L0,120 Z"
            className="fill-blue-400/40"
          />
        </svg>
        <svg
          className="relative block h-32 -mt-22 animate-wave-slow"
          style={{ width: '200%', minWidth: '200%' }}
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 C200,70 400,10 600,40 C800,70 1000,10 1200,40 C1400,70 1600,10 1800,40 C2000,70 2200,10 2400,40 L2400,120 L0,120 Z"
            className="fill-blue-300/50"
          />
        </svg>
        <svg
          className="relative block h-32 -mt-24 animate-wave"
          style={{ width: '200%', minWidth: '200%' }}
          viewBox="0 0 2400 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C250,30 450,90 600,60 C750,30 950,90 1200,60 C1450,30 1650,90 1800,60 C1950,30 2150,90 2400,60 L2400,120 L0,120 Z"
            className="fill-white/60"
          />
        </svg>
      </div>
    </div>
  );
}