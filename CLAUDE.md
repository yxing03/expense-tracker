# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Next.js 14 expense tracking application** built with TypeScript, Tailwind CSS, and localStorage for data persistence. The application allows users to track personal expenses with categories, filtering, analytics, and CSV export.

## Development Commands

### Running the Application
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

### Testing Individual Features
The app is client-side only with no backend. To test:
1. Start dev server with `npm run dev`
2. Open http://localhost:3000
3. All data persists in browser localStorage
4. Clear localStorage to reset: `localStorage.clear()` in browser console

## Architecture

### Data Flow
- **Client-Side Only**: No backend, all data in localStorage
- **State Management**: React hooks (useState, useEffect)
- **Data Persistence**: localStorage via `lib/storage.ts`
- **Type Safety**: TypeScript with strict types in `types/expense.ts`

### Key Files & Responsibilities

**`app/page.tsx`** (Main application)
- Root component managing all state
- Handles CRUD operations for expenses
- Coordinates all child components
- Manages edit mode state

**`components/ExpenseForm.tsx`** (Form component)
- Dual-mode: Add new or edit existing expenses
- Client-side form validation
- Supports date picker, amount input, category dropdown, description
- Reset form after successful add (but not after edit)

**`components/ExpenseList.tsx`** (List with filters)
- Search by description
- Filter by category and date range
- Sorted by date descending (newest first)
- Edit/delete actions trigger parent callbacks

**`components/Dashboard.tsx`** (Summary cards)
- Calculates metrics from expense array
- Four cards: Total spending, monthly spending, top category, expense count
- Uses utility functions from `lib/utils.ts`

**`components/ExpenseCharts.tsx`** (Data visualization)
- Pie chart for category distribution
- Bar chart for spending by category
- Built with Recharts library
- Only shows categories with expenses > 0

**`lib/storage.ts`** (localStorage abstraction)
- All localStorage operations isolated here
- CRUD operations: add, update, delete, get all
- Safe for SSR (checks `typeof window`)

**`lib/utils.ts`** (Helper functions)
- `formatCurrency()`: Format numbers as USD
- `formatDate()`: Format ISO dates for display
- `calculateSummary()`: Compute dashboard metrics
- `exportToCSV()`: Generate and download CSV
- `CATEGORY_COLORS`: Color mapping for categories
- `CATEGORIES`: Array of valid categories

**`types/expense.ts`** (Type definitions)
- `Expense`: Core expense object
- `Category`: Union type of valid categories
- `ExpenseFormData`: Form state shape
- `ExpenseFilters`: Filter state shape
- `SpendingSummary`: Dashboard metrics shape

### Component Communication
```
page.tsx (state owner)
  ├─> Dashboard (receives expenses array)
  ├─> ExpenseForm (receives onSubmit, optional onCancel + initialData for edit)
  ├─> ExpenseCharts (receives expenses array)
  └─> ExpenseList (receives expenses array, onEdit callback, onDelete callback)
```

## Categories

The app has 6 predefined categories:
- Food
- Transportation
- Entertainment
- Shopping
- Bills
- Other

### To Add a New Category

1. Update `types/expense.ts`:
   ```typescript
   export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other' | 'NewCategory';
   ```

2. Update `lib/utils.ts`:
   ```typescript
   export const CATEGORY_COLORS: Record<Category, string> = {
     // ... existing
     NewCategory: '#hexcolor',
   };

   export const CATEGORIES: Category[] = [...existing, 'NewCategory'];
   ```

## Styling Approach

- **Utility-First**: Tailwind CSS classes directly in components
- **No CSS Modules**: All styles are inline Tailwind
- **Color Palette**:
  - Primary: Blue (`bg-blue-600`, etc.)
  - Success: Green
  - Danger: Red
  - Warning: Orange
  - Neutral: Gray scale
- **Icons**: Lucide React (tree-shakeable icon library)
- **Responsive**: Mobile-first with `md:` and `lg:` breakpoints

## Data Storage Details

**Storage Key**: `expense-tracker-data`

**Expense Object Structure**:
```typescript
{
  id: string;              // Generated: timestamp-random
  date: string;            // ISO format: YYYY-MM-DD
  amount: number;          // Float, USD
  category: Category;      // One of 6 categories
  description: string;     // User input
  createdAt: string;       // ISO timestamp
  updatedAt: string;       // ISO timestamp
}
```

**Important Notes**:
- All dates stored as ISO strings
- Amounts stored as numbers (not strings)
- localStorage is synchronous and limited to ~5-10MB
- Data is per-browser (clearing cookies/cache loses data)

## Date Handling

- Use `date-fns` for all date operations
- Store dates as ISO strings (`YYYY-MM-DD`)
- `formatDate()` converts ISO to readable format (e.g., "Jan 15, 2025")
- `parseISO()` converts string to Date object for comparisons
- Monthly calculations use `startOfMonth()` and `endOfMonth()`

## Form Validation

**ExpenseForm validation rules**:
- **Date**: Required, cannot be in future
- **Amount**: Required, must be > 0, supports decimals
- **Category**: Always valid (dropdown)
- **Description**: Required, non-empty after trim

Validation runs on submit and clears errors on field change.

## Common Development Tasks

### Debugging localStorage
```javascript
// In browser console
localStorage.getItem('expense-tracker-data')
JSON.parse(localStorage.getItem('expense-tracker-data'))
```

### Adding New Utility Functions
Add to `lib/utils.ts` if:
- Used by multiple components
- Pure function (no side effects)
- Related to formatting, calculations, or exports

Keep in components if:
- Component-specific logic
- Uses component state
- Event handlers

### Modifying Charts
- Charts are in `components/ExpenseCharts.tsx`
- Uses Recharts library (built on D3)
- `ResponsiveContainer` makes charts responsive
- Data is filtered to exclude zero-amount categories
- Colors pulled from `CATEGORY_COLORS` mapping

### Changing Color Scheme
1. Update Tailwind classes in components (e.g., `bg-blue-600` -> `bg-purple-600`)
2. Update `CATEGORY_COLORS` in `lib/utils.ts`
3. Maintain consistent color usage across Dashboard, Charts, and List

## Testing Strategy

Since this is a demo app with no test suite:
- **Manual testing**: Run dev server and test all user flows
- **TypeScript**: Catch type errors at compile time
- **ESLint**: Run `npm run lint` to catch issues

**Key user flows to test**:
1. Add expense -> verify appears in list
2. Edit expense -> verify updates correctly
3. Delete expense -> verify removed and dashboard updates
4. Filter by category -> verify correct expenses shown
5. Filter by date range -> verify correct expenses shown
6. Search -> verify description matching works
7. Export CSV -> verify file downloads and contains correct data
8. Refresh page -> verify data persists

## Performance Considerations

- **No pagination**: All expenses render at once (fine for personal use)
- **No memoization**: Simple enough without React.memo/useMemo
- **localStorage limits**: ~5-10MB, sufficient for thousands of expenses
- **Client-side filtering**: Fast for personal expense volumes

If scaling issues arise:
- Add pagination to ExpenseList
- Implement virtual scrolling for long lists
- Consider IndexedDB for larger data
- Add React.memo to prevent unnecessary re-renders

## Known Limitations

1. **No backend**: Data doesn't sync across devices
2. **No authentication**: Anyone with browser access can see data
3. **localStorage only**: Clearing browser data loses everything
4. **No undo**: Deletions are permanent (confirmation dialog is only safeguard)
5. **Single currency**: USD only, hardcoded
6. **No recurring expenses**: Each entry is standalone
7. **Basic validation**: No duplicate detection or budget limits

## Dependencies

**Runtime**:
- `next`: Framework
- `react` / `react-dom`: UI library
- `typescript`: Type safety
- `tailwindcss`: Styling
- `recharts`: Charts
- `lucide-react`: Icons
- `date-fns`: Date utilities
- `clsx`: Conditional classes (minimal usage)

**Dev**:
- `@types/*`: TypeScript definitions
- `eslint` / `eslint-config-next`: Linting
- Various Next.js and Tailwind plugins

## Deployment

**For development**:
```bash
npm run dev
```

**For production**:
```bash
npm run build
npm start
```

**Environment Variables**: None required (no backend/API keys)

**Static Export**: Could be deployed as static site since no backend:
```bash
# Add to package.json
"scripts": {
  "export": "next build && next export"
}
```

## Future Enhancement Ideas

If extending this application:
- Add budget tracking with alerts
- Implement recurring expenses
- Support multiple currencies
- Add backend for cloud sync
- Implement authentication
- Add receipt photo uploads
- Create mobile app version
- Import from bank statements/CSV
- Add data export/import for backup
- Implement tags/labels for expenses
- Add split expenses for groups
- Create custom reports

## Troubleshooting

**Charts not rendering**: Check that Recharts is installed and expenses array has data with amounts > 0

**localStorage not persisting**: Check browser privacy settings and ensure localStorage is enabled

**TypeScript errors**: Run `npm run build` to see all type errors, fix in source files

**Build fails**: Check Node version (requires 18.18+), try clearing `.next` folder and node_modules

**Styles not applying**: Ensure Tailwind is configured correctly in `tailwind.config.ts` and `globals.css`
