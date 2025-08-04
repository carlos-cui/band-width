# Band Width - Technical Specification Document

## 🏗️ System Architecture Overview

**Band Width** is a full-stack capacity planning application built with modern technologies to provide real-time capacity management and initiative planning capabilities for engineering organizations.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React/TypeScript)             │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │   Team Dashboard │  │  Initiative Mgmt │  │ Timeline View   │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│                    Backend API (NestJS)                     │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐ │
│  │  Employee API   │  │  Capacity Calc  │  │  Data Transform │ │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│               Database (SQL Server + Prisma)                │
└─────────────────────────────────────────────────────────────┘
```

## 🎯 Core Technologies

### Frontend Stack
- **Framework**: React 18.2+ with TypeScript 4.9+
- **State Management**: React Context API with custom hooks
- **Styling**: CSS Modules with responsive design
- **Component Library**: Adobe Spectrum Design System
- **Build Tool**: Create React App with TypeScript template
- **Testing**: Jest + React Testing Library
- **Accessibility**: WCAG AA compliance with ARIA patterns

### Backend Stack
- **Runtime**: Node.js 18 LTS
- **Framework**: NestJS 10.x with TypeScript
- **Database**: SQL Server 2022 with Prisma ORM 5.x
- **API Documentation**: Swagger/OpenAPI 3.0
- **Logging**: Pino with structured logging
- **Testing**: Jest with >80% coverage target
- **Validation**: Class-validator and class-transformer

### DevOps & Infrastructure
- **Containerization**: Docker with multi-stage builds
- **Development**: Docker Compose for local environment
- **Database Migrations**: Prisma migrate with versioning
- **Environment**: Environment-based configuration
- **CORS**: Configurable cross-origin resource sharing

## 📁 Frontend Architecture

### Project Structure
```
src/
├── components/           # React components organized by feature
│   ├── common/          # Shared/reusable components
│   ├── teams/           # Team management components
│   ├── initiatives/     # Initiative management components
│   └── timeline/        # Timeline visualization components
├── context/             # React Context providers
├── services/            # API and business logic services
├── types/               # TypeScript type definitions
├── utils/               # Utility functions and calculations
├── data/                # Mock data and test fixtures
└── hooks/               # Custom React hooks
```

### Component Architecture

#### 1. Team Management Components

##### TeamDashboard (Primary Container)
**File**: `src/components/teams/TeamDashboard.tsx` (564 lines)
**Purpose**: Main dashboard orchestrating team capacity visualization

**Key Features**:
- Multi-view interface (Teams, Directors, Initiative Matrix)
- Feature flag system for A/B testing
- Real-time data integration with backend
- Responsive design with mobile optimization
- State management for view selection and filtering

**Component Integration**:
```typescript
interface TeamDashboardProps {
  onTeamClick?: (teamId: string) => void;
}

const TeamDashboard: React.FC<TeamDashboardProps> = ({ onTeamClick }) => {
  // State management
  const [currentView, setCurrentView] = useState<DashboardView>('teams');
  const [selectedPlatformGroup, setSelectedPlatformGroup] = useState<string>('All');
  
  // Feature flags
  const [accordionViewEnabled, setAccordionViewEnabled] = useState(ENABLE_ACCORDION_VIEW);
  const [visualKPIEnabled, setVisualKPIEnabled] = useState(ENABLE_VISUAL_KPI_MODE);
  const [initiativeMatrixEnabled, setInitiativeMatrixEnabled] = useState(ENABLE_INITIATIVE_MATRIX);
```

##### DirectorAccordion (Enhanced Navigation)
**File**: `src/components/teams/DirectorAccordion.tsx` (315 lines)
**Purpose**: Collapsible director view with manager previews

**Key Features**:
- Expandable/collapsible director sections
- Inline manager capacity previews
- Mini-timeline visualization
- Quick action buttons for manager access
- Smooth animations with accessibility

**Technical Implementation**:
```typescript
interface DirectorAccordionProps {
  director: Director;
  isExpanded: boolean;
  onToggle: () => void;
  onManagerSelect: (manager: DirectManager, directorLdap: string) => void;
}

// Capacity calculation integration
const directorCapacityPlan = useMemo(() => 
  calculateDirectorCapacityPlan(director, initiatives, assignments), 
  [director, initiatives, assignments]
);
```

##### ManagerSidePanel (Quick Access)
**File**: `src/components/teams/ManagerSidePanel.tsx` (232 lines)
**Purpose**: Slide-in panel for manager details and quick editing

**Key Features**:
- Slide-in animation from right
- Condensed manager overview with key stats
- 6-month roadmap preview
- Export functionality
- Keyboard navigation (Escape to close)

#### 2. Initiative Management Components

##### InitiativesPage (Advanced Planning)
**File**: `src/components/initiatives/InitiativesPage.tsx` (586 lines)
**Purpose**: Comprehensive initiative management with advanced features

**Key Features**:
- Multiple view modes (enhanced, classic, split-card)
- Advanced filtering and search
- Bulk operations with multi-select
- Integration with capacity planning
- URL parameter handling for deep linking

**Data Flow**:
```typescript
// Team-based initiative filtering
const getTeamInitiatives = useCallback((teamId: string): Initiative[] => {
  if (!assignments) return [];
  
  const teamAssignments = assignments.filter(a => a.teamId === teamId);
  return initiatives.filter(initiative => 
    teamAssignments.some(assignment => assignment.initiativeId === initiative.id)
  );
}, [initiatives, assignments]);
```

##### InitiativeCapacityPlanner (Core Planning Tool)
**File**: `src/components/initiatives/InitiativeCapacityPlanner.tsx` (230 lines)
**Purpose**: Interactive capacity allocation with real-time feedback

**Key Features**:
- Monthly capacity grid with person-weeks
- Drag-drop initiative reordering
- Real-time capacity recalculation
- Waterline indicators for capacity limits
- Individual effort breakdown

**Capacity Calculation Integration**:
```typescript
// Calculate team capacity plan with sequential burn-down
const capacityPlan = useMemo(() => {
  const teamMembers = selectedTeam.members.map(name => ({
    id: name,
    name,
    role: 'Engineer' as const,
    availability: 1.0
  }));

  return calculateTeamCapacityPlan(
    selectedTeam,
    teamMembers,
    initiatives,
    initiativeEfforts,
    initiativeOrder
  );
}, [selectedTeam, initiatives, initiativeEfforts, initiativeOrder]);
```

##### InitiativeMatrix (Cross-Team Visibility)
**File**: `src/components/teams/InitiativeMatrix.tsx` (574 lines)
**Purpose**: Sortable table for cross-team initiative oversight

**Key Features**:
- Sortable columns (Quarter, Manager, Capacity%, Status, Theme)
- Advanced multi-dimensional filtering
- Bulk operations with checkbox selection
- Integration with ManagerSidePanel
- Responsive table design

#### 3. Timeline Components

##### TimelinePage (Gantt-Style Visualization)
**File**: `src/components/timeline/TimelinePage.tsx` (106 lines)
**Purpose**: Interactive timeline with drag-drop capabilities

**Key Features**:
- Drag-and-drop initiative bars
- Month/week granularity switching
- Status indicators with visual symbols
- Real-time date adjustment
- Theme-based color coding

### State Management Architecture

#### DataContext (Central State)
**File**: `src/context/DataContext.tsx` (117 lines)
**Purpose**: Global state management for core application data

**Data Entities**:
```typescript
interface DataContextState {
  teams: Team[];
  initiatives: Initiative[];
  assignments: Assignment[];
  capacityBlocks: CapacityBlock[];
  employees: Employee[];
  directors: Director[];
  loading: boolean;
  employeesLoading: boolean;
  error: string | null;
  employeesError: string | null;
  retry: () => void;
  retryEmployees: () => void;
}
```

**Backend Integration**:
```typescript
// Fetch core data from multiple sources
const fetchCoreData = async () => {
  setLoading(true);
  try {
    const mockTeams = appService.getTeams();
    const mockInitiatives = appService.getInitiatives();
    const mockAssignments = appService.getAssignments();
    const mockCapacityBlocks = appService.getCapacityBlocks();
    
    // Create mapped data with real employee relationships
    const mappedInitiatives = createMappedInitiatives(employees);
    const mappedAssignments = createMappedAssignments(employees, mappedInitiatives);
    
    setTeams(mockTeams);
    setInitiatives(mappedInitiatives);
    setAssignments(mappedAssignments);
    // ...
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Failed to load data');
  } finally {
    setLoading(false);
  }
};
```

### Visual Enhancement Components

#### VisualKPISection (Modern Metrics)
**File**: `src/components/teams/VisualKPISection.tsx` (200 lines)
**Purpose**: Rich visual dashboards replacing static tiles

**Components**:
- **CapacityRollupChart**: Monthly capacity bars with stacked visualization
- **InitiativeSparkline**: Trend lines showing initiative activity
- **Smart Insights**: Automated analysis and recommendations

#### CapacityRollupChart (Capacity Visualization)
**File**: `src/components/teams/CapacityRollupChart.tsx` (158 lines)
**Purpose**: Stacked bar chart for capacity allocation

**Technical Implementation**:
```typescript
interface CapacityRollupChartProps {
  capacityPlans: DirectorCapacityPlan[] | DirectManagerCapacityPlan[];
  title: string;
  timeframe: number; // months
}

// Aggregate capacity data across plans
const aggregatedData = useMemo((): MonthlyCapacityData[] => {
  const monthMap = new Map<string, MonthlyCapacityData>();
  
  capacityPlans.forEach(plan => {
    plan.monthlyCapacities?.forEach(capacity => {
      // Aggregate by month with proper scaling
    });
  });
  
  return Array.from(monthMap.values()).sort((a, b) => a.month.localeCompare(b.month));
}, [capacityPlans]);
```

## 🎛️ Backend Architecture

### Project Structure
```
api/
├── src/
│   ├── employees/           # Employee management module
│   │   ├── dto/            # Data transfer objects
│   │   ├── employees.controller.ts
│   │   ├── employees.service.ts
│   │   └── employees.module.ts
│   ├── prisma/             # Database service module
│   │   ├── prisma.service.ts
│   │   └── prisma.module.ts
│   ├── app.module.ts       # Root application module
│   └── main.ts             # Application bootstrap
├── prisma/
│   └── schema.prisma       # Database schema definition
├── scripts/
│   └── init-db.sql         # Database initialization
└── docker-compose.yml     # Development environment
```

### API Endpoints

#### Employee Management API
**Base URL**: `/employees`

##### GET /employees
**Purpose**: Retrieve active employees with optional filtering

**Query Parameters**:
```typescript
interface EmployeeFilters {
  l2ManagerLdap?: string;        // Filter by L2 manager
  l3ManagerLdap?: string;        // Filter by L3 manager (Director)
  directManagerLdap?: string;    // Filter by direct manager
  platformGroup?: string;        // Filter by platform group
}
```

**Response Format**:
```typescript
interface EmployeeDto {
  uid: string;                   // Unique identifier
  displayName: string;           // Employee display name
  email: string;                 // Email address
  directManagerLdap?: string;    // Direct manager LDAP
  directManager?: string;        // Direct manager name
  l1Manager?: string;            // L1 manager name
  l2Manager?: string;            // L2 manager name
  l3Manager?: string;            // L3 manager name (Director)
  title?: string;                // Job title
  platformGroup?: string;        // Computed platform group
  active: string;                // Active status ('Y'/'N')
}
```

**Implementation**:
```typescript
@Get()
@ApiOperation({ 
  summary: 'Get active employees',
  description: 'Returns all active employees with optional filtering by manager hierarchy'
})
async findAll(
  @Query('l2ManagerLdap') l2ManagerLdap?: string,
  @Query('l3ManagerLdap') l3ManagerLdap?: string,
  @Query('directManagerLdap') directManagerLdap?: string,
  @Query('platformGroup') platformGroup?: string
): Promise<EmployeeDto[]> {
  return this.employeesService.findAllActive(
    l2ManagerLdap, 
    l3ManagerLdap, 
    directManagerLdap, 
    platformGroup
  );
}
```

##### GET /employees/count
**Purpose**: Get total count of active employees

**Response**:
```typescript
interface EmployeeCountResponse {
  count: number;
}
```

### Database Schema

#### Employee Table (DEV_HC_EMPLOYEES)
**Source**: SQL Server with ~14,000 active employee records

```sql
CREATE TABLE dbo.DEV_HC_EMPLOYEES (
    UID varchar(50) PRIMARY KEY,
    DISPLAY_NAME varchar(255) NOT NULL,
    EMAIL varchar(255) NOT NULL,
    MANAGER_LDAP varchar(50),
    L1_MANAGER_LDAP varchar(50),
    L2_MANAGER_LDAP varchar(50),
    L3_MANAGER_LDAP varchar(50),
    L4_MANAGER_LDAP varchar(50),
    L1_MANAGER varchar(255),
    L2_MANAGER varchar(255),
    L3_MANAGER varchar(255),
    L4_MANAGER varchar(255),
    DIRECT_MANAGER varchar(255),
    TITLE varchar(255),
    ACTIVE char(1) NOT NULL,
    PLATFORM_GROUP varchar(100)  -- Computed field
);
```

#### Prisma Schema Definition
```prisma
model Employee {
  uid                String    @id @map("UID") @db.VarChar(50)
  displayName        String    @map("DISPLAY_NAME") @db.VarChar(255)
  email              String    @map("EMAIL") @db.VarChar(255)
  managerLdap        String?   @map("MANAGER_LDAP") @db.VarChar(50)
  l1ManagerLdap      String?   @map("L1_MANAGER_LDAP") @db.VarChar(50)
  l2ManagerLdap      String?   @map("L2_MANAGER_LDAP") @db.VarChar(50)
  l3ManagerLdap      String?   @map("L3_MANAGER_LDAP") @db.VarChar(50)
  l1Manager          String?   @map("L1_MANAGER") @db.VarChar(255)
  l2Manager          String?   @map("L2_MANAGER") @db.VarChar(255)
  l3Manager          String?   @map("L3_MANAGER") @db.VarChar(255)
  title              String?   @map("TITLE") @db.VarChar(255)
  active             String    @map("ACTIVE") @db.Char(1)
  
  // Self-relation for manager hierarchy
  manager            Employee? @relation("EmployeeManager", fields: [managerLdap], references: [uid])
  directReports      Employee[] @relation("EmployeeManager")

  @@map("DEV_HC_EMPLOYEES")
}
```

### Service Layer Architecture

#### EmployeesService (Core Business Logic)
**File**: `api/src/employees/employees.service.ts`

**Key Methods**:
```typescript
@Injectable()
export class EmployeesService {
  constructor(private prisma: PrismaService) {}

  // Main data retrieval with filtering
  async findAllActive(
    l2ManagerLdap?: string,
    l3ManagerLdap?: string,
    directManagerLdap?: string,
    platformGroup?: string
  ): Promise<EmployeeDto[]> {
    // Complex SQL query with joins and filtering
    const employees = await this.prisma.$queryRaw`
      SELECT  he1.[UID],
              he1.[DISPLAY_NAME],
              he1.[EMAIL],
              he1.[MANAGER_LDAP],
              he1.[L1_MANAGER],
              he1.[L2_MANAGER],
              he1.[L3_MANAGER],
              he2.[DISPLAY_NAME] AS DIRECT_MANAGER,
              he1.[TITLE],
              ${this.getPlatformGroupCase()} AS PLATFORM_GROUP
      FROM    dbo.DEV_HC_EMPLOYEES he1
      LEFT JOIN dbo.DEV_HC_EMPLOYEES he2
             ON he2.UID = he1.MANAGER_LDAP
      WHERE   he1.ACTIVE = 'Y'
              ${l2ManagerLdap ? Prisma.sql`AND he1.L2_MANAGER_LDAP = ${l2ManagerLdap}` : Prisma.empty}
              ${l3ManagerLdap ? Prisma.sql`AND he1.L3_MANAGER_LDAP = ${l3ManagerLdap}` : Prisma.empty}
              ${directManagerLdap ? Prisma.sql`AND he1.MANAGER_LDAP = ${directManagerLdap}` : Prisma.empty}
      ORDER BY he1.L3_MANAGER, he1.L2_MANAGER, he1.MANAGER_LDAP, he1.DISPLAY_NAME
    `;
    
    return this.transformEmployeeData(employees);
  }

  // Platform group assignment logic
  private getPlatformGroupCase(): Prisma.Sql {
    return Prisma.sql`
      CASE 
        WHEN he1.L2_MANAGER LIKE '%Dev Platform%' THEN 'Dev Platform'
        WHEN he1.L2_MANAGER LIKE '%ACPC%' THEN 'ACPC'
        WHEN he1.L2_MANAGER LIKE '%Commerce%' THEN 'Commerce'
        WHEN he1.L2_MANAGER LIKE '%Identity%' THEN 'Identity'
        WHEN he1.L2_MANAGER LIKE '%Experience Innovation%' THEN 'XI'
        WHEN he1.L2_MANAGER LIKE '%CAI%' THEN 'CAI'
        WHEN he1.L2_MANAGER LIKE '%Admin%' THEN 'Admin'
        WHEN he1.L2_MANAGER LIKE '%TBD%' THEN 'TBD'
        ELSE 'Unmapped'
      END
    `;
  }
}
```

## 🧮 Capacity Calculation Engine

### Core Algorithms

#### calculateTeamCapacityPlan (Primary Algorithm)
**File**: `src/utils/capacityUtils.ts` (lines 76-133)
**Purpose**: Calculate monthly capacity allocation for a team

**Algorithm Flow**:
```typescript
export const calculateTeamCapacityPlan = (
  team: Team,
  teamMembers: TeamMember[],
  initiatives: Initiative[],
  initiativeEfforts: InitiativeEffortBreakdown[],
  initiativeOrder: string[]
): TeamCapacityPlan => {
  // 1. Calculate monthly available capacity
  const monthlyCapacities: MonthlyCapacity[] = [];
  for (let i = 0; i < 6; i++) {
    const month = format(addMonths(startOfMonth(new Date()), i), 'yyyy-MM');
    const availablePersonWeeks = teamMembers.reduce((sum, member) => 
      sum + (member.availability || 1.0) * PERSON_WEEKS_PER_MONTH, 0);
    
    monthlyCapacities.push({
      month,
      availablePersonWeeks,
      allocatedPersonWeeks: 0,
      remainingPersonWeeks: availablePersonWeeks,
      utilizationPercentage: 0,
      isOverCapacity: false
    });
  }

  // 2. Sequential capacity allocation by priority
  const orderedInitiatives = initiativeOrder
    .map(id => initiatives.find(i => i.id === id))
    .filter(Boolean) as Initiative[];

  orderedInitiatives.forEach(initiative => {
    const effortBreakdown = initiativeEfforts.find(e => e.initiativeId === initiative.id);
    if (!effortBreakdown) return;

    // Allocate effort month by month
    Object.entries(effortBreakdown.monthlyEffort).forEach(([month, effort]) => {
      const monthCapacity = monthlyCapacities.find(m => m.month === month);
      if (monthCapacity) {
        monthCapacity.allocatedPersonWeeks += effort;
        monthCapacity.remainingPersonWeeks = 
          monthCapacity.availablePersonWeeks - monthCapacity.allocatedPersonWeeks;
        monthCapacity.utilizationPercentage = 
          (monthCapacity.allocatedPersonWeeks / monthCapacity.availablePersonWeeks) * 100;
        monthCapacity.isOverCapacity = monthCapacity.utilizationPercentage >= 100;
      }
    });
  });

  // 3. Identify waterline (first month at/over capacity)
  const waterlineMonth = monthlyCapacities.find(m => m.isOverCapacity)?.month;

  return {
    teamId: team.id,
    monthlyCapacities,
    totalAvailablePersonWeeks: monthlyCapacities.reduce((sum, m) => sum + m.availablePersonWeeks, 0),
    totalAllocatedPersonWeeks: monthlyCapacities.reduce((sum, m) => sum + m.allocatedPersonWeeks, 0),
    waterlineMonth,
    initiativeOrder
  };
};
```

#### buildDirectorHierarchy (Hierarchy Construction)
**File**: `src/utils/hierarchicalCapacityUtils.ts` (lines 1-62)
**Purpose**: Transform flat employee data into hierarchical structure

**Algorithm**:
```typescript
export const buildDirectorHierarchy = (employees: Employee[]): Director[] => {
  const directorsMap = new Map<string, Director>();
  const directManagersMap = new Map<string, DirectManager>();

  // First pass: Create directors and direct managers
  employees.forEach(employee => {
    if (!employee.l3ManagerLdap || !employee.directManagerLdap) return;

    // Create or update director
    if (!directorsMap.has(employee.l3ManagerLdap)) {
      directorsMap.set(employee.l3ManagerLdap, {
        id: employee.l3ManagerLdap,
        ldap: employee.l3ManagerLdap,
        name: employee.l3Manager || 'Unknown Director',
        l2ManagerLdap: employee.l2ManagerLdap,
        l2Manager: employee.l2Manager,
        directManagers: [],
        platformGroup: employee.platformGroup,
      });
    }

    // Create or update direct manager
    const directManagerKey = `${employee.l3ManagerLdap}-${employee.directManagerLdap}`;
    if (!directManagersMap.has(directManagerKey)) {
      directManagersMap.set(directManagerKey, {
        id: directManagerKey,
        ldap: employee.directManagerLdap,
        name: employee.directManager || 'Unknown Manager',
        l3ManagerLdap: employee.l3ManagerLdap,
        l3Manager: employee.l3Manager || 'Unknown Director',
        teams: [],
        employees: [],
      });
    }

    // Add employee to direct manager
    directManagersMap.get(directManagerKey)!.employees.push(employee);
  });

  // Second pass: Build final hierarchy
  return Array.from(directorsMap.values()).map(director => ({
    ...director,
    directManagers: Array.from(directManagersMap.values())
      .filter(dm => dm.l3ManagerLdap === director.ldap)
  }));
};
```

### Performance Optimizations

#### Memoization Strategy
```typescript
// Expensive calculations are memoized
const directorCapacityPlan = useMemo(() => 
  calculateDirectorCapacityPlan(director, initiatives, assignments), 
  [director, initiatives, assignments]
);

const enhancedInitiatives = useMemo((): InitiativeWithManager[] => {
  // Complex data transformation with manager mapping
  return initiatives.map(initiative => {
    // ... expensive computation
  });
}, [initiatives, assignments, directors]);
```

#### Efficient Data Structures
```typescript
// Use Maps for O(1) lookups in large datasets
const directorsMap = new Map<string, Director>();
const initiativeMap = new Map<string, Initiative>();

// Batch operations for better performance
const aggregatedData = capacityPlans.reduce((acc, plan) => {
  // Aggregate multiple plans efficiently
}, new Map());
```

## 🎨 Styling Architecture

### CSS Organization Strategy
```
components/
├── teams/
│   ├── TeamDashboard.css         # 770+ lines - Main dashboard styles
│   ├── DirectorAccordion.css     # 450+ lines - Accordion animations
│   ├── VisualKPISection.css      # 400+ lines - Visual metrics
│   └── InitiativeMatrix.css      # 847+ lines - Table and filtering
├── initiatives/
│   ├── InitiativesPage.css       # Modern card layouts
│   ├── InitiativeCapacityPlanner.css  # Interactive planning grid
│   └── InitiativeDetailModal.css # Modal and form styling
└── timeline/
    ├── TimelinePage.css          # Timeline container
    └── TimelineView.css          # Gantt-style visualization
```

### Design System Implementation

#### Color Palette
```css
/* Capacity Health Colors */
:root {
  --capacity-healthy: #10b981;      /* Green: <80% */
  --capacity-at-limit: #f59e0b;     /* Yellow: 80-99% */
  --capacity-over: #ef4444;         /* Red: ≥100% */
  
  /* Status Colors */
  --status-in-progress: #3b82f6;    /* Blue */
  --status-at-risk: #f59e0b;        /* Orange */
  --status-not-started: #6b7280;    /* Gray */
  --status-completed: #10b981;      /* Green */
}
```

#### Responsive Breakpoints
```css
/* Mobile First Approach */
.component {
  /* Base mobile styles */
}

@media (min-width: 480px) {
  /* Large mobile / small tablet */
}

@media (min-width: 768px) {
  /* Tablet */
  .team-dashboard__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1200px) {
  /* Desktop */
  .team-dashboard__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1400px) {
  /* Large desktop */
  .initiative-matrix {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}
```

#### Animation System
```css
/* Smooth transitions for interactive elements */
.director-accordion__content {
  transition: max-height 0.3s ease-in-out,
              opacity 0.2s ease-in-out;
}

.manager-side-panel {
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.2, 1);
}

.manager-side-panel.open {
  transform: translateX(0);
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

## 🔧 Feature Flag System

### Implementation Strategy
**File**: `src/components/teams/TeamDashboard.tsx`

```typescript
// Environment-based feature flags with localStorage fallback
const ENABLE_ACCORDION_VIEW = process.env.REACT_APP_ACCORDION_VIEW === 'true' || 
                              localStorage.getItem('enableAccordionView') === 'true';

const ENABLE_VISUAL_KPI_MODE = process.env.REACT_APP_VISUAL_KPI === 'true' || 
                               localStorage.getItem('enableVisualKPI') === 'true';

const ENABLE_INITIATIVE_MATRIX = process.env.REACT_APP_INITIATIVE_MATRIX === 'true' || 
                                 localStorage.getItem('enableInitiativeMatrix') === 'true';

// State management with persistence
const [accordionViewEnabled, setAccordionViewEnabled] = useState(ENABLE_ACCORDION_VIEW);

const toggleAccordionView = () => {
  const newValue = !accordionViewEnabled;
  setAccordionViewEnabled(newValue);
  localStorage.setItem('enableAccordionView', newValue.toString());
};
```

### Feature Flag Benefits
- **Safe Rollouts**: New features can be enabled gradually
- **A/B Testing**: Compare user engagement with different UX patterns
- **Quick Rollback**: Instant rollback without code deployment
- **User Preference**: Individual users can opt into beta features

## 🚀 Performance Considerations

### Frontend Optimizations

#### Component Memoization
```typescript
// Prevent unnecessary re-renders
const ExpensiveComponent = React.memo<ComponentProps>(({ data, onAction }) => {
  // Complex rendering logic
}, (prevProps, nextProps) => {
  // Custom equality check for complex props
  return prevProps.data.id === nextProps.data.id && 
         prevProps.data.lastModified === nextProps.data.lastModified;
});
```

#### Efficient State Updates
```typescript
// Batch state updates to minimize re-renders
const handleBulkOperation = useCallback((operation: BulkInitiativeOperation) => {
  startTransition(() => {
    // Large state updates wrapped in transition
    setInitiatives(prev => 
      prev.map(initiative => 
        operation.initiativeIds.includes(initiative.id) 
          ? { ...initiative, ...operation.parameters }
          : initiative
      )
    );
  });
}, []);
```

#### Lazy Loading
```typescript
// Code splitting for large components
const InitiativeMatrix = lazy(() => import('./InitiativeMatrix'));
const TimelineView = lazy(() => import('../timeline/TimelineView'));

// Render with Suspense
<Suspense fallback={<LoadingSpinner />}>
  <InitiativeMatrix {...props} />
</Suspense>
```

### Backend Optimizations

#### Database Query Optimization
```typescript
// Efficient SQL with joins to minimize round trips
const employees = await this.prisma.$queryRaw`
  SELECT  he1.*,
          he2.DISPLAY_NAME AS DIRECT_MANAGER
  FROM    dbo.DEV_HC_EMPLOYEES he1
  LEFT JOIN dbo.DEV_HC_EMPLOYEES he2 ON he2.UID = he1.MANAGER_LDAP
  WHERE   he1.ACTIVE = 'Y'
  ORDER BY he1.L3_MANAGER, he1.L2_MANAGER, he1.MANAGER_LDAP
`;
```

#### Response Caching
```typescript
// Cache frequently accessed data
@Injectable()
export class EmployeesService {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private readonly CACHE_TTL = 5 * 60 * 1000; // 5 minutes

  async findAllActive(...args): Promise<EmployeeDto[]> {
    const cacheKey = JSON.stringify(args);
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_TTL) {
      return cached.data;
    }
    
    const data = await this.fetchFromDatabase(...args);
    this.cache.set(cacheKey, { data, timestamp: Date.now() });
    return data;
  }
}
```

## 🔒 Security Implementation

### API Security
```typescript
// CORS configuration
app.enableCors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  methods: ['GET'],  // Restrict to read-only operations
  credentials: true,
});

// Input validation
@Get()
async findAll(
  @Query('l2ManagerLdap') @IsOptional() @IsString() l2ManagerLdap?: string,
  @Query('platformGroup') @IsOptional() @IsIn(VALID_PLATFORM_GROUPS) platformGroup?: string
): Promise<EmployeeDto[]> {
  // Validated inputs only
}
```

### Data Protection
```typescript
// Sanitize employee data before sending to frontend
private transformEmployeeData(employees: any[]): EmployeeDto[] {
  return employees.map(emp => ({
    uid: emp.UID,
    displayName: emp.DISPLAY_NAME,
    email: emp.EMAIL,
    // Exclude sensitive fields like personal information
    directManager: emp.DIRECT_MANAGER,
    title: emp.TITLE,
    // ... only necessary fields
  }));
}
```

## 📊 Monitoring & Observability

### Logging Strategy
```typescript
// Structured logging with context
@Injectable()
export class EmployeesService {
  private readonly logger = new Logger(EmployeesService.name);

  async findAllActive(...filters): Promise<EmployeeDto[]> {
    const startTime = Date.now();
    
    this.logger.log({
      message: 'Fetching active employees',
      filters: { ...filters },
      requestId: randomUUID()
    });
    
    try {
      const result = await this.fetchEmployees(...filters);
      
      this.logger.log({
        message: 'Successfully fetched employees',
        count: result.length,
        duration: Date.now() - startTime
      });
      
      return result;
    } catch (error) {
      this.logger.error({
        message: 'Failed to fetch employees',
        error: error.message,
        filters: { ...filters }
      });
      throw error;
    }
  }
}
```

### Performance Monitoring
```typescript
// Frontend performance tracking
const performanceObserver = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    if (entry.entryType === 'measure') {
      console.log(`${entry.name}: ${entry.duration}ms`);
    }
  });
});

performanceObserver.observe({ entryTypes: ['measure'] });

// Track capacity calculation performance
performance.mark('capacity-calc-start');
const capacityPlan = calculateTeamCapacityPlan(/* ... */);
performance.mark('capacity-calc-end');
performance.measure('capacity-calculation', 'capacity-calc-start', 'capacity-calc-end');
```

## 🧪 Testing Strategy

### Component Testing
```typescript
// Example test for TeamDashboard
describe('TeamDashboard', () => {
  const mockProps = {
    onTeamClick: jest.fn()
  };

  beforeEach(() => {
    // Mock DataContext
    jest.mocked(useData).mockReturnValue({
      teams: mockTeams,
      initiatives: mockInitiatives,
      loading: false,
      error: null
    });
  });

  it('should render team cards when data is loaded', () => {
    render(<TeamDashboard {...mockProps} />);
    
    expect(screen.getByText('Team Capacity Dashboard')).toBeInTheDocument();
    expect(screen.getAllByTestId('team-card')).toHaveLength(mockTeams.length);
  });

  it('should handle view switching correctly', async () => {
    render(<TeamDashboard {...mockProps} />);
    
    const directorsButton = screen.getByText('Directors View');
    await user.click(directorsButton);
    
    expect(screen.getByTestId('directors-view')).toBeInTheDocument();
  });
});
```

### API Testing
```typescript
describe('EmployeesController', () => {
  let controller: EmployeesController;
  let service: EmployeesService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      controllers: [EmployeesController],
      providers: [
        {
          provide: EmployeesService,
          useValue: {
            findAllActive: jest.fn().mockResolvedValue(mockEmployees)
          }
        }
      ]
    }).compile();

    controller = module.get<EmployeesController>(EmployeesController);
    service = module.get<EmployeesService>(EmployeesService);
  });

  it('should return active employees', async () => {
    const result = await controller.findAll();
    
    expect(result).toEqual(mockEmployees);
    expect(service.findAllActive).toHaveBeenCalledWith(
      undefined, undefined, undefined, undefined
    );
  });

  it('should apply filters when provided', async () => {
    await controller.findAll('manager123', 'group456');
    
    expect(service.findAllActive).toHaveBeenCalledWith(
      'manager123', undefined, undefined, 'group456'
    );
  });
});
```

## 📦 Deployment Architecture

### Docker Configuration
```dockerfile
# Multi-stage build for optimal size
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
RUN npm run build

EXPOSE 3001
CMD ["npm", "run", "start:prod"]
```

### Docker Compose
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3001:3001"
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - NODE_ENV=production
    depends_on:
      - database

  database:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      - SA_PASSWORD=${SA_PASSWORD}
      - ACCEPT_EULA=Y
    ports:
      - "1433:1433"
    volumes:
      - sql_data:/var/opt/mssql
```

---

## 🎯 Engineering Manager Focus Areas

Based on your stated focus on the engineering manager persona, here are the key technical components to prioritize:

### 1. DirectManager Detail Views
- **Enhanced Capacity Grid**: Individual-level person-weeks allocation
- **Team Member Management**: Skills, availability, and role tracking
- **Real-time Validation**: Capacity constraint checking

### 2. Improved Data Entry Workflows
- **CSV Import Service**: Bulk data loading from existing planning tools
- **Template System**: Quarter-over-quarter planning templates
- **Auto-save Functionality**: Draft management and conflict resolution

### 3. Individual Contributor Integration
- **Effort Estimation Interface**: Bottom-up planning capabilities
- **Progress Tracking**: Real-time status updates and completion tracking
- **Skill Matrix**: Capability-based assignment recommendations

### 4. Advanced Planning Features
- **Dependency Management**: Initiative relationships and blocking factors
- **Risk Assessment**: Confidence levels and mitigation planning
- **Resource Optimization**: AI-powered capacity balancing suggestions

This technical specification provides the detailed implementation guide needed to maintain and evolve the existing system while optimizing for the engineering manager use case. 