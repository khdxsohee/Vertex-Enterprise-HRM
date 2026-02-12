
export enum Department {
  HR = 'Human Resources',
  Engineering = 'Engineering',
  Sales = 'Sales',
  Marketing = 'Marketing',
  Operations = 'Operations',
  Finance = 'Finance'
}

export interface Employee {
  id: string;
  name: string;
  designation: string;
  department: Department;
  email: string;
  phone: string;
  baseSalary: number; // In PKR
  joiningDate: string;
  overtimeRate: number; // PKR per hour
}

export interface PayrollRecord {
  id: string;
  employeeId: string;
  month: string; // YYYY-MM
  overtimeHours: number;
  allowances: number;
  deductions: number;
  bonus: number;
  taxAmount: number;
  netSalary: number;
  status: 'Draft' | 'Paid';
  processedAt: string;
}

export interface DashboardStats {
  totalEmployees: number;
  totalMonthlyPayroll: number;
  averageSalary: number;
  topDepartment: string;
}
