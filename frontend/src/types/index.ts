export interface Employee {
  id: string;
  name: string;
  email: string;
  title: string;
  managerId?: string;
  teamId: string;
  level: string;
  startDate: string;
  location: string;
}

export interface Team {
  id: string;
  name: string;
  managerId: string;
  parentTeamId?: string;
  members: Employee[];
}

export interface Allocation {
  employeeId: string;
  initiativeId: string;
  month: string; // YYYY-MM format
  allocation: number; // percentage 0-100
}

export interface Initiative {
  id: string;
  name: string;
  description: string;
  priority: number;
  startDate: string;
  endDate: string;
  teamId: string;
  status: 'planning' | 'in-progress' | 'completed' | 'on-hold';
  allocations: Allocation[];
}

export interface MonthlyCapacity {
  month: string; // YYYY-MM format
  teamId: string;
  totalCapacity: number; // person-weeks
  allocatedCapacity: number; // person-weeks
  availableCapacity: number; // person-weeks
  utilizationPercentage: number;
}

export interface QuarterlyCapacity {
  quarter: string; // YYYY-Q# format
  teamId: string;
  months: MonthlyCapacity[];
  totalCapacity: number;
  allocatedCapacity: number;
  availableCapacity: number;
  utilizationPercentage: number;
}

export interface DirectorView {
  directorId: string;
  teams: Team[];
  initiatives: Initiative[];
  quarterlyCapacity: QuarterlyCapacity[];
}