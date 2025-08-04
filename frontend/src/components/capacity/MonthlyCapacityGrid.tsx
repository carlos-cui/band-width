import React, { useState } from 'react';
import { useCapacityStore } from '../../store/capacityStore';
import { getMonthsInQuarter, formatMonth, calculateWorkingWeeksInMonth } from '../../utils/capacityCalculations';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { Employee, Initiative, Allocation } from '../../types';

interface MonthlyCapacityGridProps {
  teamId: string;
  quarter: string;
}

export const MonthlyCapacityGrid: React.FC<MonthlyCapacityGridProps> = ({ teamId, quarter }) => {
  const { employees, initiatives, allocations, updateAllocation, deleteAllocation } = useCapacityStore();
  const [editingCell, setEditingCell] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  
  // Get team members
  const teamMembers = employees.filter(e => e.teamId === teamId);
  const teamInitiatives = initiatives.filter(i => i.teamId === teamId);
  const months = getMonthsInQuarter(quarter);
  
  // Handle allocation update
  const handleAllocationUpdate = (employee: Employee, initiative: Initiative, month: string, value: number) => {
    if (value === 0) {
      deleteAllocation(employee.id, initiative.id, month);
    } else {
      updateAllocation({
        employeeId: employee.id,
        initiativeId: initiative.id,
        month,
        allocation: Math.min(100, Math.max(0, value))
      });
    }
    setEditingCell(null);
  };
  
  // Get allocation value
  const getAllocationValue = (employeeId: string, initiativeId: string, month: string): number => {
    const allocation = allocations.find(
      a => a.employeeId === employeeId && a.initiativeId === initiativeId && a.month === month
    );
    return allocation?.allocation || 0;
  };
  
  // Calculate total allocation for an employee in a month
  const getEmployeeMonthTotal = (employeeId: string, month: string): number => {
    return allocations
      .filter(a => a.employeeId === employeeId && a.month === month)
      .reduce((sum, a) => sum + a.allocation, 0);
  };
  
  // Create cell key
  const getCellKey = (employeeId: string, initiativeId: string, month: string) => 
    `${employeeId}-${initiativeId}-${month}`;
  
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Monthly Capacity Planning</h3>
          <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Initiative
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="sticky left-0 z-10 bg-gray-50 px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Team Member
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Initiative
              </th>
              {months.map(month => (
                <th key={month} className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {formatMonth(month)}
                  <div className="text-xs font-normal text-gray-400">
                    {calculateWorkingWeeksInMonth(month).toFixed(1)} weeks
                  </div>
                </th>
              ))}
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                Quarter Total
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {teamMembers.map(employee => (
              <React.Fragment key={employee.id}>
                {teamInitiatives.map((initiative, idx) => {
                  const quarterTotal = months.reduce(
                    (sum, month) => sum + getAllocationValue(employee.id, initiative.id, month),
                    0
                  ) / 3; // Average allocation across quarter
                  
                  return (
                    <tr key={`${employee.id}-${initiative.id}`} className={idx === 0 ? 'border-t-2 border-gray-300' : ''}>
                      {idx === 0 && (
                        <td className="sticky left-0 z-10 bg-white px-6 py-4 whitespace-nowrap" rowSpan={teamInitiatives.length + 1}>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                            <div className="text-sm text-gray-500">{employee.title}</div>
                          </div>
                        </td>
                      )}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{initiative.name}</div>
                      </td>
                      {months.map(month => {
                        const cellKey = getCellKey(employee.id, initiative.id, month);
                        const value = getAllocationValue(employee.id, initiative.id, month);
                        const isEditing = editingCell === cellKey;
                        
                        return (
                          <td key={month} className="px-6 py-4 whitespace-nowrap text-center">
                            {isEditing ? (
                              <input
                                type="number"
                                value={editValue}
                                onChange={(e) => setEditValue(Number(e.target.value))}
                                onBlur={() => handleAllocationUpdate(employee, initiative, month, editValue)}
                                onKeyPress={(e) => {
                                  if (e.key === 'Enter') {
                                    handleAllocationUpdate(employee, initiative, month, editValue);
                                  }
                                }}
                                className="w-16 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                autoFocus
                                min="0"
                                max="100"
                              />
                            ) : (
                              <button
                                onClick={() => {
                                  setEditingCell(cellKey);
                                  setEditValue(value);
                                }}
                                className={`w-16 px-2 py-1 text-sm rounded hover:bg-gray-100 ${
                                  value > 0 ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-400'
                                }`}
                              >
                                {value > 0 ? `${value}%` : '-'}
                              </button>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className={`text-sm font-medium ${quarterTotal > 0 ? 'text-blue-700' : 'text-gray-400'}`}>
                          {quarterTotal > 0 ? `${quarterTotal.toFixed(0)}%` : '-'}
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {/* Total row for employee */}
                <tr className="bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    Total Allocation
                  </td>
                  {months.map(month => {
                    const total = getEmployeeMonthTotal(employee.id, month);
                    const isOverAllocated = total > 100;
                    
                    return (
                      <td key={month} className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          isOverAllocated 
                            ? 'bg-red-100 text-red-800' 
                            : total > 85 
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {total}%
                        </span>
                      </td>
                    );
                  })}
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className="text-sm font-medium text-gray-900">
                      {(months.reduce((sum, month) => sum + getEmployeeMonthTotal(employee.id, month), 0) / 3).toFixed(0)}%
                    </span>
                  </td>
                </tr>
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};