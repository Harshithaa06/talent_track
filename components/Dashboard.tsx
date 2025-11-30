import React from 'react';
import { JobApplication, ApplicationStatus, MetricCardProps, UserRole } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Briefcase, CheckCircle, Clock, XCircle, Users, Building, TrendingUp, AlertCircle } from 'lucide-react';

interface Props {
  applications: JobApplication[];
  role: UserRole;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-start justify-between hover:shadow-md transition-shadow">
    <div>
      <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
    <div className={`p-3 rounded-lg ${color} bg-opacity-10 text-${color.replace('bg-', '').replace('text-', '')}`}>
      {icon}
    </div>
  </div>
);

export const Dashboard: React.FC<Props> = ({ applications, role }) => {
  // --- Student Data (Existing) ---
  const totalApps = applications.length;
  const interviewing = applications.filter(a => a.status === ApplicationStatus.INTERVIEW).length;
  const offers = applications.filter(a => a.status === ApplicationStatus.OFFER).length;
  const rejected = applications.filter(a => a.status === ApplicationStatus.REJECTED).length;

  const statusData = [
    { name: 'Applied', value: applications.filter(a => a.status === ApplicationStatus.APPLIED).length, color: '#3b82f6' },
    { name: 'Screening', value: applications.filter(a => a.status === ApplicationStatus.SCREENING).length, color: '#a855f7' },
    { name: 'Interview', value: interviewing, color: '#f59e0b' },
    { name: 'Offer', value: offers, color: '#10b981' },
    { name: 'Rejected', value: rejected, color: '#f43f5e' },
  ].filter(d => d.value > 0);

  // --- Employer Mock Data ---
  const employerData = [
     { name: 'Frontend Dev', apps: 45 },
     { name: 'Backend Dev', apps: 32 },
     { name: 'Product Mgr', apps: 18 },
     { name: 'Designer', apps: 24 },
  ];

  // --- Officer Mock Data ---
  const placementData = [
    { name: 'CS', placed: 85 },
    { name: 'IT', placed: 78 },
    { name: 'ECE', placed: 65 },
    { name: 'MECH', placed: 50 },
  ];

  const renderContent = () => {
    switch (role) {
      case 'student':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard title="Total Applications" value={totalApps} icon={<Briefcase size={20} />} color="bg-blue-100 text-blue-600" />
              <MetricCard title="Interviews" value={interviewing} icon={<Clock size={20} />} color="bg-amber-100 text-amber-600" />
              <MetricCard title="Offers" value={offers} icon={<CheckCircle size={20} />} color="bg-emerald-100 text-emerald-600" />
              <MetricCard title="Rejections" value={rejected} icon={<XCircle size={20} />} color="bg-rose-100 text-rose-600" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-gray-900 mb-6">Application Status Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={statusData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        );

      case 'employer':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard title="Active Jobs" value={4} icon={<Briefcase size={20} />} color="bg-blue-100 text-blue-600" />
              <MetricCard title="Total Applicants" value={119} icon={<Users size={20} />} color="bg-indigo-100 text-indigo-600" />
              <MetricCard title="Interviews Scheduled" value={12} icon={<Clock size={20} />} color="bg-amber-100 text-amber-600" />
              <MetricCard title="Offers Extended" value={3} icon={<CheckCircle size={20} />} color="bg-emerald-100 text-emerald-600" />
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-6">
              <h3 className="font-semibold text-gray-900 mb-6">Applicants per Role</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={employerData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="apps" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );

      case 'officer':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard title="Total Students" value={450} icon={<Users size={20} />} color="bg-blue-100 text-blue-600" />
              <MetricCard title="Placed Students" value={320} icon={<CheckCircle size={20} />} color="bg-emerald-100 text-emerald-600" />
              <MetricCard title="Placement Rate" value="71%" icon={<TrendingUp size={20} />} color="bg-green-100 text-green-600" />
              <MetricCard title="Companies Visiting" value={28} icon={<Building size={20} />} color="bg-purple-100 text-purple-600" />
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-6">
              <h3 className="font-semibold text-gray-900 mb-6">Placement % by Department</h3>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={placementData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="placed" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </>
        );

      case 'admin':
        return (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard title="System Users" value={1205} icon={<Users size={20} />} color="bg-slate-100 text-slate-600" />
              <MetricCard title="Active Sessions" value={45} icon={<TrendingUp size={20} />} color="bg-green-100 text-green-600" />
              <MetricCard title="Pending Approvals" value={8} icon={<AlertCircle size={20} />} color="bg-amber-100 text-amber-600" />
              <MetricCard title="Server Uptime" value="99.9%" icon={<CheckCircle size={20} />} color="bg-blue-100 text-blue-600" />
            </div>
             <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">System Health & Logs</h3>
              <div className="space-y-4">
                 {[1,2,3,4].map(i => (
                     <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                         <div className="flex items-center gap-3">
                             <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                             <span className="text-sm font-medium text-gray-700">System backup completed successfully</span>
                         </div>
                         <span className="text-xs text-gray-400">2 mins ago</span>
                     </div>
                 ))}
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">
          {role === 'student' && "Overview of your job search performance"}
          {role === 'employer' && "Recruitment pipeline overview"}
          {role === 'officer' && "University placement statistics"}
          {role === 'admin' && "System administration overview"}
        </p>
      </div>
      {renderContent()}
    </div>
  );
};