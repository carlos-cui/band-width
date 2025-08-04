# Band Width - Engineering Capacity Planning Tool

A modern capacity planning tool designed for engineering directors to manage team allocation and resource planning at monthly and quarterly levels.

## Current Implementation Status

We've successfully implemented the core UI for engineering directors with the following features:

### ✅ Completed Features

1. **React TypeScript Project Setup**
   - Modern Vite-based React 18 application
   - TypeScript for type safety
   - Tailwind CSS for styling
   - Component-based architecture

2. **Quarterly Capacity Overview**
   - High-level view of all teams' capacity and utilization
   - Summary cards showing key metrics
   - Color-coded utilization indicators
   - Sortable by utilization percentage

3. **Monthly Capacity Planning Grid**
   - Detailed allocation planning by team member and initiative
   - Click-to-edit allocation percentages
   - Real-time total calculations
   - Over-allocation warnings

4. **Data Models & State Management**
   - Comprehensive TypeScript types for all entities
   - Zustand store for global state management
   - Mock data generation for testing

### 🎯 Next Implementation Steps

1. **CSV/Excel Import** (Priority: High)
   - Bulk upload existing planning data
   - Data validation and error handling
   - Import mapping interface

2. **Templates System** (Priority: Medium)
   - Save current quarter as template
   - Apply templates to future quarters
   - Template management UI

3. **Auto-save Features** (Priority: Medium)
   - Automatic draft saving
   - Conflict resolution
   - Recovery from browser crashes

## Running the Application

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the application.

## Architecture Overview

The application follows the architecture outlined in the original specifications:
- **Frontend**: React with TypeScript, modern component patterns
- **State Management**: Zustand for simplicity and performance
- **Styling**: Tailwind CSS for rapid development
- **Data Flow**: Unidirectional with clear separation of concerns

## Key Files to Review

- `/frontend/src/components/capacity/QuarterlyCapacityView.tsx` - Main dashboard view
- `/frontend/src/components/capacity/MonthlyCapacityGrid.tsx` - Detailed planning interface
- `/frontend/src/store/capacityStore.ts` - Global state management
- `/frontend/src/utils/capacityCalculations.ts` - Core business logic