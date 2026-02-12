
import React, { useMemo } from 'react';
import { Employee, PayrollRecord } from '../types';
// Fix: Import PKR_FORMAT and Icons from constants instead of types
import { PKR_FORMAT, Icons } from '../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

interface DashboardProps {
  employees: Employee[];
  payroll: PayrollRecord[];
}

const Dashboard: React.FC<DashboardProps> = ({ employees, payroll }) => {
  const stats = useMemo(() => {
    const totalMonthly = payroll.reduce((acc, curr) => acc + curr.netSalary, 0);
    const avg = employees.length > 0 ? employees.reduce((acc, curr) => acc + curr.baseSalary, 0) / employees.length : 0;
    
    const deptCount: Record<string, number> = {};
    employees.forEach(emp => {
      deptCount[emp.department] = (deptCount[emp.department] || 0) + 1;
    });
    
    const topDept = Object.entries(deptCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A';

    return {
      totalEmployees: employees.length,
      totalMonthlyPayroll: totalMonthly,
      averageSalary: avg,
      topDepartment: topDept
    };
  }, [employees, payroll]);

  const deptData = useMemo(() => {
    const data: Record<string, number> = {};
    employees.forEach(emp => {
      data[emp.department] = (data[emp.department] || 0) + emp.baseSalary;
    });
    return Object.entries(data).map(([name, value]) => ({ name, value }));
  }, [employees]);

  const monthlyTrend = useMemo(() => {
    const months: Record<string, number> = {};
    payroll.forEach(p => {
      months[p.month] = (months[p.month] || 0) + p.netSalary;
    });
    return Object.entries(months).map(([name, value]) => ({ name, value })).sort((a,b) => a.name.localeCompare(b.name));
  }, [payroll]);

  const COLORS = ['#0f172a', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-end border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Executive Intelligence</h2>
          <p className="text-slate-400 mt-1 font-medium">Consolidated Human Capital & Fiscal Overview</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-2">
          <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Encrypted Session</span>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Capital', value: stats.totalEmployees, color: 'text-slate-900', sub: 'Active Workforce' },
          { label: 'Fiscal Outflow', value: PKR_FORMAT.format(stats.totalMonthlyPayroll), color: 'text-blue-600', sub: 'Current Period' },
          { label: 'Mean Base Comp', value: PKR_FORMAT.format(stats.averageSalary), color: 'text-slate-700', sub: 'Organizational Avg' },
          { label: 'Primary Sector', value: stats.topDepartment, color: 'text-indigo-600', sub: 'Largest Department' },
        ].map((item, idx) => (
          <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-blue-100 transition-colors">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] mb-1">{item.label}</p>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
            <p className="text-[10px] text-slate-400 mt-2 italic">{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Salary by Department */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Departmental Fiscal Load</h3>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#cbd5e1" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#cbd5e1" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `Rs ${val/1000}k`} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                  formatter={(value: number) => [PKR_FORMAT.format(value), 'Operational Load']}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {deptData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Temporal Spending Matrix</h3>
          </div>
          <div className="h-80">
            {monthlyTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={monthlyTrend}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    fill="#8884d8"
                    paddingAngle={8}
                    dataKey="value"
                    stroke="none"
                  >
                    {monthlyTrend.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => PKR_FORMAT.format(value)} 
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-300">
                <Icons.BankNotes />
                <p className="mt-4 text-xs font-bold uppercase tracking-widest">Insufficient Temporal Data</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
