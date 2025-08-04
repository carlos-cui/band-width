import React from 'react';
import { useCapacityStore } from '../../store/capacityStore';
import { getQuarterlyCapacity, formatMonth, getUtilizationColor, getUtilizationStatus } from '../../utils/capacityCalculations';
import { ChevronRight, Users, TrendingUp, AlertTriangle } from 'lucide-react';

export const QuarterlyCapacityView: React.FC = () => {
  const { teams, employees, allocations, selectedQuarter } = useCapacityStore();
  
  // Calculate quarterly capacity for all teams
  const teamsWithCapacity = teams.map(team => ({
    team,
    capacity: getQuarterlyCapacity(team, employees, allocations, selectedQuarter)
  }));
  
  // Sort teams by utilization percentage (descending)
  teamsWithCapacity.sort((a, b) => b.capacity.utilizationPercentage - a.capacity.utilizationPercentage);
  
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Quarterly Capacity Overview</h1>
          <p className="text-gray-600 mt-2">Engineering capacity planning for {selectedQuarter}</p>
        </div>
        
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Teams</p>
                <p className="text-2xl font-bold text-gray-900">{teams.length}</p>
              </div>
              <Users className="h-8 w-8 text-blue-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Engineers</p>
                <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Avg. Utilization</p>
                <p className="text-2xl font-bold text-gray-900">
                  {teamsWithCapacity.length > 0 
                    ? Math.round(teamsWithCapacity.reduce((sum, t) => sum + t.capacity.utilizationPercentage, 0) / teamsWithCapacity.length)
                    : 0}%
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Over-allocated Teams</p>
                <p className="text-2xl font-bold text-gray-900">
                  {teamsWithCapacity.filter(t => t.capacity.utilizationPercentage > 95).length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </div>
        </div>
        
        {/* Teams Capacity Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Team Capacity Breakdown</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Team
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Engineers
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Capacity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Allocated
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilization
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Monthly Breakdown
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {teamsWithCapacity.map(({ team, capacity }) => {
                  const teamMembers = employees.filter(e => e.teamId === team.id);
                  const utilizationColor = getUtilizationColor(capacity.utilizationPercentage);
                  const utilizationStatus = getUtilizationStatus(capacity.utilizationPercentage);
                  
                  return (
                    <tr key={team.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{team.name}</div>
                          <div className="text-sm text-gray-500">
                            {teamMembers.find(e => e.id === team.managerId)?.name || 'No Manager'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {teamMembers.length}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {capacity.totalCapacity.toFixed(1)} weeks
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {capacity.allocatedCapacity.toFixed(1)} weeks
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {capacity.availableCapacity.toFixed(1)} weeks
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${utilizationColor}`}>
                            {capacity.utilizationPercentage.toFixed(0)}% - {utilizationStatus}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex space-x-2">
                          {capacity.months.map(month => (
                            <div key={month.month} className="text-xs">
                              <div className="text-gray-500">{formatMonth(month.month).split(' ')[0]}</div>
                              <div className={`font-medium ${month.utilizationPercentage > 95 ? 'text-red-600' : 'text-gray-900'}`}>
                                {month.utilizationPercentage.toFixed(0)}%
                              </div>
                            </div>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button 
                          onClick={() => useCapacityStore.getState().setSelectedTeam(team.id)}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};