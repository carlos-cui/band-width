import { create } from 'zustand';
import { Employee, Team, Initiative, Allocation } from '../types';

interface CapacityStore {
  // Data
  employees: Employee[];
  teams: Team[];
  initiatives: Initiative[];
  allocations: Allocation[];
  
  // Selected items
  selectedTeamId: string | null;
  selectedQuarter: string;
  
  // Actions
  setEmployees: (employees: Employee[]) => void;
  setTeams: (teams: Team[]) => void;
  setInitiatives: (initiatives: Initiative[]) => void;
  setAllocations: (allocations: Allocation[]) => void;
  setSelectedTeam: (teamId: string | null) => void;
  setSelectedQuarter: (quarter: string) => void;
  
  // Allocation actions
  updateAllocation: (allocation: Allocation) => void;
  deleteAllocation: (employeeId: string, initiativeId: string, month: string) => void;
  
  // Initiative actions
  addInitiative: (initiative: Initiative) => void;
  updateInitiative: (initiative: Initiative) => void;
  deleteInitiative: (initiativeId: string) => void;
}

// Helper to get current quarter
const getCurrentQuarter = () => {
  const now = new Date();
  const quarter = Math.floor(now.getMonth() / 3) + 1;
  return `${now.getFullYear()}-Q${quarter}`;
};

export const useCapacityStore = create<CapacityStore>((set) => ({
  // Initial data
  employees: [],
  teams: [],
  initiatives: [],
  allocations: [],
  
  // Initial selections
  selectedTeamId: null,
  selectedQuarter: getCurrentQuarter(),
  
  // Basic setters
  setEmployees: (employees) => set({ employees }),
  setTeams: (teams) => set({ teams }),
  setInitiatives: (initiatives) => set({ initiatives }),
  setAllocations: (allocations) => set({ allocations }),
  setSelectedTeam: (selectedTeamId) => set({ selectedTeamId }),
  setSelectedQuarter: (selectedQuarter) => set({ selectedQuarter }),
  
  // Allocation management
  updateAllocation: (allocation) => set((state) => {
    const existingIndex = state.allocations.findIndex(
      a => a.employeeId === allocation.employeeId && 
          a.initiativeId === allocation.initiativeId && 
          a.month === allocation.month
    );
    
    if (existingIndex >= 0) {
      const newAllocations = [...state.allocations];
      newAllocations[existingIndex] = allocation;
      return { allocations: newAllocations };
    } else {
      return { allocations: [...state.allocations, allocation] };
    }
  }),
  
  deleteAllocation: (employeeId, initiativeId, month) => set((state) => ({
    allocations: state.allocations.filter(
      a => !(a.employeeId === employeeId && a.initiativeId === initiativeId && a.month === month)
    )
  })),
  
  // Initiative management
  addInitiative: (initiative) => set((state) => ({
    initiatives: [...state.initiatives, initiative]
  })),
  
  updateInitiative: (initiative) => set((state) => ({
    initiatives: state.initiatives.map(i => i.id === initiative.id ? initiative : i)
  })),
  
  deleteInitiative: (initiativeId) => set((state) => ({
    initiatives: state.initiatives.filter(i => i.id !== initiativeId),
    allocations: state.allocations.filter(a => a.initiativeId !== initiativeId)
  }))
}));