import React, { useEffect } from 'react';
import { QuarterlyCapacityView } from './components/capacity/QuarterlyCapacityView';
import { MonthlyCapacityGrid } from './components/capacity/MonthlyCapacityGrid';
import { QuarterSelector } from './components/common/QuarterSelector';
import { useCapacityStore } from './store/capacityStore';
import { generateMockData } from './utils/mockData';

function App() {
  const { setEmployees, setTeams, setInitiatives, setAllocations, selectedTeamId } = useCapacityStore();
  
  // Initialize with mock data
  useEffect(() => {
    const mockData = generateMockData();
    setEmployees(mockData.employees);
    setTeams(mockData.teams);
    setInitiatives(mockData.initiatives);
    setAllocations(mockData.allocations);
  }, [setEmployees, setTeams, setInitiatives, setAllocations]);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Band Width</h1>
              <p className="text-sm text-gray-600">Engineering Capacity Planning</p>
            </div>
            <QuarterSelector />
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedTeamId ? (
          <div className="space-y-8">
            <button
              onClick={() => useCapacityStore.getState().setSelectedTeam(null)}
              className="text-blue-600 hover:text-blue-800 font-medium text-sm"
            >
              ← Back to Overview
            </button>
            <MonthlyCapacityGrid 
              teamId={selectedTeamId} 
              quarter={useCapacityStore.getState().selectedQuarter} 
            />
          </div>
        ) : (
          <QuarterlyCapacityView />
        )}
      </main>
    </div>
  );
}

export default App;