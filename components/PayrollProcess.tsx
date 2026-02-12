
import React, { useState } from 'react';
import { Employee, PayrollRecord } from '../types';
// Fix: Import PKR_FORMAT from constants instead of types
import { PKR_FORMAT } from '../constants';
import { calculateTax } from '../utils';

interface PayrollProps {
  employees: Employee[];
  payrollRecords: PayrollRecord[];
  addPayroll: (record: PayrollRecord) => void;
}

const PayrollProcess: React.FC<PayrollProps> = ({ employees, payrollRecords, addPayroll }) => {
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [month, setMonth] = useState(new Date().toISOString().substring(0, 7));
  const [otHours, setOtHours] = useState(0);
  const [allowance, setAllowance] = useState(0);
  const [bonus, setBonus] = useState(0);
  const [deduction, setDeduction] = useState(0);

  const processPayroll = (e: React.FormEvent) => {
    e.preventDefault();
    const emp = employees.find(e => e.id === selectedEmpId);
    if (!emp) return;

    const basePay = emp.baseSalary;
    const otPay = otHours * emp.overtimeRate;
    const gross = basePay + otPay + allowance + bonus - deduction;
    const tax = calculateTax(gross);
    const net = gross - tax;

    const record: PayrollRecord = {
      id: Math.random().toString(36).substr(2, 9),
      employeeId: selectedEmpId,
      month,
      overtimeHours: otHours,
      allowances: allowance,
      bonus,
      deductions: deduction,
      taxAmount: tax,
      netSalary: net,
      status: 'Paid',
      processedAt: new Date().toISOString()
    };

    addPayroll(record);
    // Reset fields
    setOtHours(0);
    setAllowance(0);
    setBonus(0);
    setDeduction(0);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Processor Panel */}
      <div className="lg:col-span-1">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden sticky top-8">
          <div className="p-6 border-b border-slate-100 bg-emerald-50/50">
            <h3 className="text-lg font-bold text-slate-800">Process Salary</h3>
            <p className="text-xs text-slate-500 mt-1 uppercase font-semibold">Generate Monthly Payout</p>
          </div>
          <form onSubmit={processPayroll} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Employee</label>
              <select 
                required
                value={selectedEmpId} 
                onChange={(e) => setSelectedEmpId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none transition-all bg-white"
              >
                <option value="">Select Employee...</option>
                {employees.map(e => <option key={e.id} value={e.id}>{e.name} ({e.department})</option>)}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Billing Month</label>
                <input type="month" value={month} onChange={(e) => setMonth(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Overtime Hrs</label>
                <input type="number" min="0" value={otHours} onChange={(e) => setOtHours(Number(e.target.value))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Allowances</label>
                <input type="number" min="0" value={allowance} onChange={(e) => setAllowance(Number(e.target.value))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Performance Bonus</label>
                <input type="number" min="0" value={bonus} onChange={(e) => setBonus(Number(e.target.value))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Deductions (Fine/Loan)</label>
              <input type="number" min="0" value={deduction} onChange={(e) => setDeduction(Number(e.target.value))} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 outline-none border-red-100 focus:border-red-400" />
            </div>

            <button 
              type="submit" 
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-100 transition-all flex items-center justify-center space-x-2 mt-4"
              disabled={!selectedEmpId}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <span>Confirm Payout</span>
            </button>
          </form>
        </div>
      </div>

      {/* Recent Records */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[500px]">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-800">Payout History</h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md uppercase tracking-wide">Enterprise Vault</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employee</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Month</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tax (PKR)</th>
                  <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Net Pay</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {payrollRecords.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-400 italic">
                      No records processed yet.
                    </td>
                  </tr>
                ) : (
                  payrollRecords.map((rec) => {
                    const empName = employees.find(e => e.id === rec.employeeId)?.name || 'Unknown';
                    return (
                      <tr key={rec.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-slate-800">{empName}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 font-medium">{rec.month}</td>
                        <td className="px-6 py-4 text-sm text-red-500 font-medium">{PKR_FORMAT.format(rec.taxAmount)}</td>
                        <td className="px-6 py-4 text-right">
                          <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
                            {PKR_FORMAT.format(rec.netSalary)}
                          </span>
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayrollProcess;
