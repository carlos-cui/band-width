import React from 'react';
import { useCapacityStore } from '../../store/capacityStore';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const QuarterSelector: React.FC = () => {
  const { selectedQuarter, setSelectedQuarter } = useCapacityStore();
  
  // Parse current quarter
  const [year, quarterNum] = selectedQuarter.split('-Q').map(Number);
  
  // Generate available quarters (current year +/- 1)
  const quarters: string[] = [];
  for (let y = year - 1; y <= year + 1; y++) {
    for (let q = 1; q <= 4; q++) {
      quarters.push(`${y}-Q${q}`);
    }
  }
  
  // Navigate to previous/next quarter
  const navigateQuarter = (direction: 'prev' | 'next') => {
    let newQuarter = quarterNum;
    let newYear = year;
    
    if (direction === 'prev') {
      newQuarter--;
      if (newQuarter < 1) {
        newQuarter = 4;
        newYear--;
      }
    } else {
      newQuarter++;
      if (newQuarter > 4) {
        newQuarter = 1;
        newYear++;
      }
    }
    
    setSelectedQuarter(`${newYear}-Q${newQuarter}`);
  };
  
  // Get current date info
  const currentDate = new Date();
  const currentQuarter = Math.floor(currentDate.getMonth() / 3) + 1;
  const currentYear = currentDate.getFullYear();
  const isCurrentQuarter = year === currentYear && quarterNum === currentQuarter;
  
  return (
    <div className="flex items-center space-x-4 bg-white rounded-lg shadow px-4 py-3">
      <button
        onClick={() => navigateQuarter('prev')}
        className="p-2 rounded hover:bg-gray-100 transition-colors"
        aria-label="Previous quarter"
      >
        <ChevronLeft className="h-5 w-5 text-gray-600" />
      </button>
      
      <select
        value={selectedQuarter}
        onChange={(e) => setSelectedQuarter(e.target.value)}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
      >
        {quarters.map(quarter => {
          const [qYear, qNum] = quarter.split('-Q').map(Number);
          const isCurrent = qYear === currentYear && qNum === currentQuarter;
          
          return (
            <option key={quarter} value={quarter}>
              {quarter} {isCurrent && '(Current)'}
            </option>
          );
        })}
      </select>
      
      <button
        onClick={() => navigateQuarter('next')}
        className="p-2 rounded hover:bg-gray-100 transition-colors"
        aria-label="Next quarter"
      >
        <ChevronRight className="h-5 w-5 text-gray-600" />
      </button>
      
      {isCurrentQuarter && (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Current Quarter
        </span>
      )}
    </div>
  );
};