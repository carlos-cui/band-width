import { Employee, Team, Allocation, MonthlyCapacity, QuarterlyCapacity } from '../types';
import { startOfMonth, endOfMonth, format, differenceInWeeks, startOfQuarter, endOfQuarter } from 'date-fns';

// Constants
const WEEKS_PER_MONTH = 4.33; // Average weeks per month
const WORKING_DAYS_PERCENTAGE = 0.85; // Account for holidays, PTO, etc.

// Calculate working weeks in a month accounting for partial weeks
export const calculateWorkingWeeksInMonth = (yearMonth: string): number => {
  const [year, month] = yearMonth.split('-').map(Number);
  const start = startOfMonth(new Date(year, month - 1));
  const end = endOfMonth(new Date(year, month - 1));
  const weeks = differenceInWeeks(end, start) + 1;
  return weeks * WORKING_DAYS_PERCENTAGE;
};

// Calculate total capacity for a team in a given month
export const calculateTeamMonthlyCapacity = (
  team: Team,
  employees: Employee[],
  month: string
): number => {
  const teamMembers = employees.filter(e => e.teamId === team.id);
  const workingWeeks = calculateWorkingWeeksInMonth(month);
  return teamMembers.length * workingWeeks;
};

// Calculate allocated capacity for a team in a given month
export const calculateTeamAllocatedCapacity = (
  team: Team,
  employees: Employee[],
  allocations: Allocation[],
  month: string
): number => {
  const teamMembers = employees.filter(e => e.teamId === team.id);
  const workingWeeks = calculateWorkingWeeksInMonth(month);
  
  let totalAllocated = 0;
  teamMembers.forEach(member => {
    const memberAllocations = allocations.filter(
      a => a.employeeId === member.id && a.month === month
    );
    const totalAllocationPercentage = memberAllocations.reduce(
      (sum, a) => sum + a.allocation, 0
    );
    totalAllocated += (totalAllocationPercentage / 100) * workingWeeks;
  });
  
  return totalAllocated;
};

// Get monthly capacity data for a team
export const getMonthlyCapacity = (
  team: Team,
  employees: Employee[],
  allocations: Allocation[],
  month: string
): MonthlyCapacity => {
  const totalCapacity = calculateTeamMonthlyCapacity(team, employees, month);
  const allocatedCapacity = calculateTeamAllocatedCapacity(team, employees, allocations, month);
  const availableCapacity = totalCapacity - allocatedCapacity;
  const utilizationPercentage = totalCapacity > 0 ? (allocatedCapacity / totalCapacity) * 100 : 0;
  
  return {
    month,
    teamId: team.id,
    totalCapacity,
    allocatedCapacity,
    availableCapacity,
    utilizationPercentage
  };
};

// Get quarterly capacity data for a team
export const getQuarterlyCapacity = (
  team: Team,
  employees: Employee[],
  allocations: Allocation[],
  quarter: string
): QuarterlyCapacity => {
  const [year, q] = quarter.split('-Q').map(Number);
  const quarterStart = startOfQuarter(new Date(year, (q - 1) * 3));
  
  const months: MonthlyCapacity[] = [];
  for (let i = 0; i < 3; i++) {
    const monthDate = new Date(quarterStart.getFullYear(), quarterStart.getMonth() + i);
    const monthStr = format(monthDate, 'yyyy-MM');
    months.push(getMonthlyCapacity(team, employees, allocations, monthStr));
  }
  
  const totalCapacity = months.reduce((sum, m) => sum + m.totalCapacity, 0);
  const allocatedCapacity = months.reduce((sum, m) => sum + m.allocatedCapacity, 0);
  const availableCapacity = totalCapacity - allocatedCapacity;
  const utilizationPercentage = totalCapacity > 0 ? (allocatedCapacity / totalCapacity) * 100 : 0;
  
  return {
    quarter,
    teamId: team.id,
    months,
    totalCapacity,
    allocatedCapacity,
    availableCapacity,
    utilizationPercentage
  };
};

// Get list of months in a quarter
export const getMonthsInQuarter = (quarter: string): string[] => {
  const [year, q] = quarter.split('-Q').map(Number);
  const quarterStart = startOfQuarter(new Date(year, (q - 1) * 3));
  
  const months: string[] = [];
  for (let i = 0; i < 3; i++) {
    const monthDate = new Date(quarterStart.getFullYear(), quarterStart.getMonth() + i);
    months.push(format(monthDate, 'yyyy-MM'));
  }
  
  return months;
};

// Format month for display
export const formatMonth = (yearMonth: string): string => {
  const [year, month] = yearMonth.split('-').map(Number);
  return format(new Date(year, month - 1), 'MMM yyyy');
};

// Format quarter for display
export const formatQuarter = (quarter: string): string => {
  return quarter; // Already in YYYY-Q# format
};

// Get utilization color based on percentage
export const getUtilizationColor = (percentage: number): string => {
  if (percentage < 70) return 'text-yellow-600 bg-yellow-50';
  if (percentage <= 85) return 'text-green-600 bg-green-50';
  if (percentage <= 95) return 'text-orange-600 bg-orange-50';
  return 'text-red-600 bg-red-50';
};

// Get utilization status text
export const getUtilizationStatus = (percentage: number): string => {
  if (percentage < 70) return 'Under-utilized';
  if (percentage <= 85) return 'Optimal';
  if (percentage <= 95) return 'Near capacity';
  return 'Over-allocated';
};