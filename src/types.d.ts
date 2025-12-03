// src/types.d.ts 

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: "Admin" | "Employee";
  leaveBalance: number;
}


export interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, userData: User) => void;
  logout: () => void;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LeaveRequest {
  id: number;
  employeeId: number;
  type: 'Annual' | 'Sick' | 'Maternity' | 'Paternity' | 'Other';
  startDate: string;
  endDate: string;
  durationDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Canceled';
  managerComment?: string;
  requestedOn: string;
}

export type Role = User['role'];  
