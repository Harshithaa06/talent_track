import React, { useState } from 'react';
import { UserRole } from '../types';
import { GraduationCap, Briefcase, Building2, ShieldCheck, Mail, Lock, User, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface Props {
  onLogin: (role: UserRole) => void;
}

type AuthPage = 'role-select' | 'login' | 'register';

export const Login: React.FC<Props> = ({ onLogin }) => {
  const [currentPage, setCurrentPage] = useState<AuthPage>('role-select');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const roles: { id: UserRole; label: string; icon: React.ReactNode; color: string; description: string }[] = [
    { 
      id: 'student', 
      label: 'Student', 
      icon: <GraduationCap size={32} />, 
      color: 'bg-indigo-600 hover:bg-indigo-700',
      description: 'Track job applications and interview prep'
    },
    { 
      id: 'employer', 
      label: 'Employer', 
      icon: <Briefcase size={32} />, 
      color: 'bg-emerald-600 hover:bg-emerald-700',
      description: 'Post jobs and manage candidates'
    },
    { 
      id: 'officer', 
      label: 'Placement Officer', 
      icon: <Building2 size={32} />, 
      color: 'bg-amber-600 hover:bg-amber-700',
      description: 'Manage placements and students'
    },
    { 
      id: 'admin', 
      label: 'Admin', 
      icon: <ShieldCheck size={32} />, 
      color: 'bg-slate-700 hover:bg-slate-800',
      description: 'System administration'
    },
  ];

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setCurrentPage('login');
    setError('');
    setSuccess('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!loginForm.email || !loginForm.password) {
      setError('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginForm.email)) {
      setError('Please enter a valid email');
      return;
    }

    if (selectedRole) {
      onLogin(selectedRole);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!registerForm.fullName || !registerForm.email || !registerForm.phone || !registerForm.password || !registerForm.confirmPassword) {
      setError('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerForm.email)) {
      setError('Please enter a valid email');
      return;
    }

    if (registerForm.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setSuccess('Registration successful! Please login with your credentials.');
    setTimeout(() => {
      setCurrentPage('login');
      setRegisterForm({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
      setLoginForm({ email: registerForm.email, password: '' });
    }, 1500);
  };

  const handleBack = () => {
    setCurrentPage('role-select');
    setSelectedRole(null);
    setError('');
    setSuccess('');
    setLoginForm({ email: '', password: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <div className="mb-8 text-center">
        <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-4xl shadow-lg mx-auto mb-4">
          T
        </div>
        <h1 className="text-3xl font-bold text-gray-900">TalentTrack</h1>
        <p className="text-gray-500 mt-2">University Placement Management System</p>
      </div>

      {/* Role Selection Page */}
      {currentPage === 'role-select' && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-3xl">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2 text-center">Select your role to continue</h2>
          <p className="text-gray-500 text-center mb-8">Choose the role that best describes you</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => handleRoleSelect(role.id)}
                className="flex flex-col items-center justify-center p-6 rounded-xl border border-gray-200 hover:border-transparent hover:shadow-lg transition-all group relative overflow-hidden"
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity ${role.color.split(' ')[0]}`}></div>
                <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white mb-4 transition-transform group-hover:scale-110 ${role.color}`}>
                  {role.icon}
                </div>
                <span className="font-semibold text-gray-900">{role.label}</span>
                <span className="text-xs text-gray-500 mt-2 text-center">{role.description}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Login Page */}
      {currentPage === 'login' && selectedRole && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-md">
          <button
            onClick={handleBack}
            className="flex items-center text-indigo-600 hover:text-indigo-700 mb-6 font-medium"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back
          </button>

          <h2 className="text-2xl font-semibold text-gray-900 mb-1">Welcome back!</h2>
          <p className="text-gray-500 text-sm mb-6">Login as {roles.find(r => r.id === selectedRole)?.label}</p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6 text-sm text-green-700">
              {success}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Don't have an account?{' '}
              <button
                onClick={() => setCurrentPage('register')}
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Create one
              </button>
            </p>
          </div>
        </div>
      )}

      {/* Registration Page */}
      {currentPage === 'register' && selectedRole && (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 w-full max-w-md">
          <button
            onClick={handleBack}
            className="flex items-center text-indigo-600 hover:text-indigo-700 mb-6 font-medium"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back
          </button>

          <h2 className="text-2xl font-semibold text-gray-900 mb-1">Create account</h2>
          <p className="text-gray-500 text-sm mb-6">Register as {roles.find(r => r.id === selectedRole)?.label}</p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-6 text-sm text-green-700">
              {success}
            </div>
          )}

          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  value={registerForm.fullName}
                  onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  value={registerForm.phone}
                  onChange={(e) => setRegisterForm({ ...registerForm, phone: e.target.value })}
                  placeholder="+1 (555) 000-0000"
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Already have an account?{' '}
              <button
                onClick={() => setCurrentPage('login')}
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                Login here
              </button>
            </p>
          </div>
        </div>
      )}
      
      <p className="mt-8 text-sm text-gray-400">© 2024 TalentTrack Systems. All rights reserved.</p>
    </div>
  );
};