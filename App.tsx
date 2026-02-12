
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import PayrollProcess from './components/PayrollProcess';
import AIInsights from './components/AIInsights';
import { Employee, PayrollRecord } from './types';
import { getStorageData, setStorageData } from './utils';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [payrollRecords, setPayrollRecords] = useState<PayrollRecord[]>([]);

  // Load initial data from localStorage
  useEffect(() => {
    const savedEmployees = getStorageData<Employee[]>('ksh_employees', []);
    const savedPayroll = getStorageData<PayrollRecord[]>('ksh_payroll', []);
    setEmployees(savedEmployees);
    setPayrollRecords(savedPayroll);
  }, []);

  const addEmployee = (newEmp: Employee) => {
    const updated = [...employees, newEmp];
    setEmployees(updated);
    setStorageData('ksh_employees', updated);
  };

  const deleteEmployee = (id: string) => {
    const updated = employees.filter(e => e.id !== id);
    setEmployees(updated);
    setStorageData('ksh_employees', updated);
  };

  const addPayroll = (record: PayrollRecord) => {
    const updated = [record, ...payrollRecords];
    setPayrollRecords(updated);
    setStorageData('ksh_payroll', updated);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard employees={employees} payroll={payrollRecords} />;
      case 'employees':
        return <EmployeeList employees={employees} addEmployee={addEmployee} deleteEmployee={deleteEmployee} />;
      case 'payroll':
        return <PayrollProcess employees={employees} payrollRecords={payrollRecords} addPayroll={addPayroll} />;
      case 'insights':
        return <AIInsights employees={employees} payroll={payrollRecords} />;
      default:
        return <Dashboard employees={employees} payroll={payrollRecords} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
