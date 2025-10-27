# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. Track your personal finances with an intuitive interface, powerful filtering, and insightful analytics.

![Expense Tracker](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8)

## Features

### Core Functionality
- **Add Expenses**: Easily add expenses with date, amount, category, and description
- **Edit & Delete**: Full CRUD operations for managing your expenses
- **Smart Filtering**: Filter expenses by date range, category, and search text
- **Data Persistence**: All data stored locally using localStorage

### Dashboard & Analytics
- **Summary Cards**: Quick overview of total spending, monthly spending, and top categories
- **Visual Charts**: Pie and bar charts for spending analysis
- **Category Breakdown**: See spending distribution across all categories
- **Real-time Updates**: All views update instantly as you manage expenses

### Export & Data Management
- **CSV Export**: Download your expense data in CSV format for external analysis
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Categories

The app supports six expense categories:
- 🍔 **Food**: Groceries, restaurants, and dining
- 🚗 **Transportation**: Gas, public transit, rideshares
- 🎬 **Entertainment**: Movies, games, subscriptions
- 🛍️ **Shopping**: Clothing, electronics, general purchases
- 💰 **Bills**: Utilities, rent, insurance
- 📦 **Other**: Miscellaneous expenses

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns

## Prerequisites

- Node.js 18.18.0 or higher (recommended: 20.0.0+)
- npm 8.0.0 or higher

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd expense-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm start` - Start the production server
- `npm run lint` - Run ESLint to check code quality

## Usage Guide

### Adding an Expense

1. Fill out the expense form at the top of the page:
   - **Date**: Select the expense date (defaults to today)
   - **Amount**: Enter the expense amount in dollars
   - **Category**: Choose from the dropdown menu
   - **Description**: Add a brief description

2. Click "Add Expense" to save

### Filtering Expenses

Use the filter controls in the expense list:
- **Search**: Type to search expense descriptions
- **Category**: Filter by specific category or view all
- **Date Range**: Set start and end dates to view expenses in a specific period

### Editing an Expense

1. Click the edit icon (pencil) on any expense
2. The form will populate with the expense data
3. Make your changes and click "Update Expense"
4. Click "Cancel" to discard changes

### Deleting an Expense

1. Click the delete icon (trash) on any expense
2. Confirm the deletion in the popup dialog

### Exporting Data

Click the "Export CSV" button in the header to download all your expenses as a CSV file. The file includes:
- Date
- Category
- Description
- Amount

## Project Structure

```
expense-tracker/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main application page
│   └── globals.css         # Global styles
├── components/
│   ├── Dashboard.tsx       # Summary cards component
│   ├── ExpenseCharts.tsx   # Chart visualizations
│   ├── ExpenseForm.tsx     # Add/edit expense form
│   └── ExpenseList.tsx     # Expense list with filters
├── lib/
│   ├── storage.ts          # localStorage utilities
│   └── utils.ts            # Helper functions
├── types/
│   └── expense.ts          # TypeScript type definitions
└── public/                 # Static assets
```

## Key Components

### ExpenseForm
- Form validation
- Support for add and edit modes
- Date picker with max date constraint
- Number input with decimal support
- Category dropdown

### ExpenseList
- Real-time filtering and search
- Sorted by date (newest first)
- Edit and delete actions
- Summary statistics

### Dashboard
- Four summary cards showing key metrics
- Color-coded category indicators
- Responsive grid layout

### ExpenseCharts
- Pie chart for category distribution
- Bar chart for spending by category
- Interactive tooltips
- Responsive design

## Data Storage

All expense data is stored in the browser's localStorage under the key `expense-tracker-data`. This means:
- ✅ Data persists across browser sessions
- ✅ No server required
- ✅ Privacy-focused (data stays on your device)
- ⚠️ Data is browser-specific
- ⚠️ Clearing browser data will delete expenses

## Browser Compatibility

- Chrome/Edge: 90+
- Firefox: 88+
- Safari: 14+
- Mobile browsers: iOS Safari 14+, Chrome Android 90+

## Development Notes

### Adding New Categories

To add a new expense category:

1. Update the `Category` type in `types/expense.ts`:
```typescript
export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other' | 'YourNewCategory';
```

2. Add a color in `lib/utils.ts`:
```typescript
export const CATEGORY_COLORS: Record<Category, string> = {
  // ... existing categories
  YourNewCategory: '#yourcolor',
};
```

3. Add to the categories array:
```typescript
export const CATEGORIES: Category[] = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other', 'YourNewCategory'];
```

### Customizing Colors

Color scheme can be modified in:
- Tailwind classes in components (e.g., `bg-blue-600`)
- `CATEGORY_COLORS` object in `lib/utils.ts`
- Global CSS in `app/globals.css`

## Troubleshooting

### Node Version Warning
If you see a Node version warning, upgrade to Node.js 20.0.0+ for best compatibility:
```bash
nvm install 20
nvm use 20
```

### localStorage Quota Exceeded
If you store thousands of expenses, you may hit localStorage limits (~5-10MB). Consider implementing:
- Data export/import
- Pagination
- Archive old expenses

### Build Errors
If you encounter build errors:
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

## Future Enhancements

Potential features for future versions:
- Budget tracking and alerts
- Recurring expenses
- Multiple currency support
- Cloud sync with authentication
- Mobile app (React Native)
- Receipt photo uploads
- Advanced reporting and insights
- Data import from bank statements

## Contributing

This is a demo project, but suggestions and improvements are welcome!

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Charts by [Recharts](https://recharts.org/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ using Next.js and TypeScript**
