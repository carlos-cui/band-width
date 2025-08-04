import { Employee, Team, Initiative, Allocation } from '../types';

export const generateMockData = () => {
  // Generate teams
  const teams: Team[] = [
    {
      id: 'team-1',
      name: 'Platform Engineering',
      managerId: 'emp-1',
      members: []
    },
    {
      id: 'team-2', 
      name: 'Mobile Engineering',
      managerId: 'emp-5',
      members: []
    },
    {
      id: 'team-3',
      name: 'Data Engineering',
      managerId: 'emp-9',
      members: []
    },
    {
      id: 'team-4',
      name: 'Frontend Engineering',
      managerId: 'emp-13',
      members: []
    }
  ];
  
  // Generate employees
  const employees: Employee[] = [
    // Platform Engineering
    { id: 'emp-1', name: 'Sarah Chen', email: 'sarah.chen@company.com', title: 'Engineering Manager', teamId: 'team-1', level: 'M2', startDate: '2020-01-15', location: 'San Francisco' },
    { id: 'emp-2', name: 'John Smith', email: 'john.smith@company.com', title: 'Senior Engineer', teamId: 'team-1', level: 'E5', startDate: '2019-06-01', location: 'San Francisco' },
    { id: 'emp-3', name: 'Maria Garcia', email: 'maria.garcia@company.com', title: 'Staff Engineer', teamId: 'team-1', level: 'E6', startDate: '2018-03-15', location: 'New York' },
    { id: 'emp-4', name: 'David Kim', email: 'david.kim@company.com', title: 'Engineer II', teamId: 'team-1', level: 'E4', startDate: '2021-09-01', location: 'Remote' },
    
    // Mobile Engineering
    { id: 'emp-5', name: 'Alex Johnson', email: 'alex.johnson@company.com', title: 'Engineering Manager', teamId: 'team-2', level: 'M2', startDate: '2019-11-01', location: 'Seattle' },
    { id: 'emp-6', name: 'Emma Wilson', email: 'emma.wilson@company.com', title: 'Senior Engineer', teamId: 'team-2', level: 'E5', startDate: '2020-04-15', location: 'Seattle' },
    { id: 'emp-7', name: 'Michael Brown', email: 'michael.brown@company.com', title: 'Engineer II', teamId: 'team-2', level: 'E4', startDate: '2021-01-15', location: 'Seattle' },
    { id: 'emp-8', name: 'Lisa Zhang', email: 'lisa.zhang@company.com', title: 'Engineer II', teamId: 'team-2', level: 'E4', startDate: '2022-03-01', location: 'Remote' },
    
    // Data Engineering
    { id: 'emp-9', name: 'Robert Taylor', email: 'robert.taylor@company.com', title: 'Engineering Manager', teamId: 'team-3', level: 'M2', startDate: '2018-07-01', location: 'Austin' },
    { id: 'emp-10', name: 'Jennifer Lee', email: 'jennifer.lee@company.com', title: 'Staff Engineer', teamId: 'team-3', level: 'E6', startDate: '2017-05-15', location: 'Austin' },
    { id: 'emp-11', name: 'Chris Martinez', email: 'chris.martinez@company.com', title: 'Senior Engineer', teamId: 'team-3', level: 'E5', startDate: '2020-08-01', location: 'Austin' },
    { id: 'emp-12', name: 'Amy Davis', email: 'amy.davis@company.com', title: 'Engineer II', teamId: 'team-3', level: 'E4', startDate: '2021-11-15', location: 'Remote' },
    
    // Frontend Engineering
    { id: 'emp-13', name: 'Tom Anderson', email: 'tom.anderson@company.com', title: 'Engineering Manager', teamId: 'team-4', level: 'M2', startDate: '2019-02-01', location: 'San Francisco' },
    { id: 'emp-14', name: 'Sophie White', email: 'sophie.white@company.com', title: 'Senior Engineer', teamId: 'team-4', level: 'E5', startDate: '2020-06-15', location: 'San Francisco' },
    { id: 'emp-15', name: 'James Thompson', email: 'james.thompson@company.com', title: 'Engineer II', teamId: 'team-4', level: 'E4', startDate: '2021-04-01', location: 'Remote' },
    { id: 'emp-16', name: 'Olivia Clark', email: 'olivia.clark@company.com', title: 'Engineer II', teamId: 'team-4', level: 'E4', startDate: '2022-01-15', location: 'New York' }
  ];
  
  // Update teams with members
  teams.forEach(team => {
    team.members = employees.filter(emp => emp.teamId === team.id);
  });
  
  // Generate initiatives
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  
  const initiatives: Initiative[] = [
    // Platform Engineering initiatives
    {
      id: 'init-1',
      name: 'Kubernetes Migration',
      description: 'Migrate legacy services to Kubernetes',
      priority: 1,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 4).padStart(2, '0')}-30`,
      teamId: 'team-1',
      status: 'in-progress',
      allocations: []
    },
    {
      id: 'init-2',
      name: 'CI/CD Pipeline Upgrade',
      description: 'Modernize deployment pipeline',
      priority: 2,
      startDate: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 5).padStart(2, '0')}-30`,
      teamId: 'team-1',
      status: 'planning',
      allocations: []
    },
    
    // Mobile Engineering initiatives
    {
      id: 'init-3',
      name: 'iOS App Redesign',
      description: 'Complete redesign of iOS application',
      priority: 1,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 3).padStart(2, '0')}-30`,
      teamId: 'team-2',
      status: 'in-progress',
      allocations: []
    },
    {
      id: 'init-4',
      name: 'Android Performance',
      description: 'Optimize Android app performance',
      priority: 2,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}-30`,
      teamId: 'team-2',
      status: 'in-progress',
      allocations: []
    },
    
    // Data Engineering initiatives
    {
      id: 'init-5',
      name: 'Data Lake Migration',
      description: 'Migrate to cloud data lake',
      priority: 1,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 6).padStart(2, '0')}-30`,
      teamId: 'team-3',
      status: 'planning',
      allocations: []
    },
    {
      id: 'init-6',
      name: 'Real-time Analytics',
      description: 'Build real-time analytics pipeline',
      priority: 2,
      startDate: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 4).padStart(2, '0')}-30`,
      teamId: 'team-3',
      status: 'planning',
      allocations: []
    },
    
    // Frontend Engineering initiatives
    {
      id: 'init-7',
      name: 'React 18 Upgrade',
      description: 'Upgrade all apps to React 18',
      priority: 1,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}-30`,
      teamId: 'team-4',
      status: 'in-progress',
      allocations: []
    },
    {
      id: 'init-8',
      name: 'Design System 2.0',
      description: 'Create new component library',
      priority: 2,
      startDate: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-01`,
      endDate: `${currentYear}-${String(currentMonth + 4).padStart(2, '0')}-30`,
      teamId: 'team-4',
      status: 'planning',
      allocations: []
    }
  ];
  
  // Generate allocations
  const allocations: Allocation[] = [
    // Platform Engineering allocations
    { employeeId: 'emp-2', initiativeId: 'init-1', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 80 },
    { employeeId: 'emp-2', initiativeId: 'init-1', month: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}`, allocation: 60 },
    { employeeId: 'emp-3', initiativeId: 'init-1', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 50 },
    { employeeId: 'emp-3', initiativeId: 'init-2', month: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}`, allocation: 40 },
    { employeeId: 'emp-4', initiativeId: 'init-1', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 100 },
    
    // Mobile Engineering allocations
    { employeeId: 'emp-6', initiativeId: 'init-3', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 70 },
    { employeeId: 'emp-6', initiativeId: 'init-4', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 30 },
    { employeeId: 'emp-7', initiativeId: 'init-3', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 80 },
    { employeeId: 'emp-8', initiativeId: 'init-4', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 90 },
    
    // Data Engineering allocations
    { employeeId: 'emp-10', initiativeId: 'init-5', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 60 },
    { employeeId: 'emp-11', initiativeId: 'init-5', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 40 },
    { employeeId: 'emp-11', initiativeId: 'init-6', month: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}`, allocation: 50 },
    { employeeId: 'emp-12', initiativeId: 'init-6', month: `${currentYear}-${String(currentMonth + 2).padStart(2, '0')}`, allocation: 80 },
    
    // Frontend Engineering allocations
    { employeeId: 'emp-14', initiativeId: 'init-7', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 100 },
    { employeeId: 'emp-15', initiativeId: 'init-7', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 50 },
    { employeeId: 'emp-15', initiativeId: 'init-8', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 50 },
    { employeeId: 'emp-16', initiativeId: 'init-8', month: `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}`, allocation: 70 }
  ];
  
  return {
    employees,
    teams,
    initiatives,
    allocations
  };
};