
import { Employee, PayrollRecord } from './types';

export const calculateTax = (monthlySalary: number): number => {
  // Simplified Pakistan Salary Tax Calculation (Sample)
  // Tax slabs change yearly, this is a representative simplified model for demonstration
  if (monthlySalary <= 50000) return 0;
  if (monthlySalary <= 100000) return (monthlySalary - 50000) * 0.05;
  if (monthlySalary <= 200000) return 2500 + (monthlySalary - 100000) * 0.15;
  return 17500 + (monthlySalary - 200000) * 0.25;
};

export const getStorageData = <T,>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const setStorageData = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};
