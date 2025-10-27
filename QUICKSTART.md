# Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open in Browser
Navigate to: **http://localhost:3000**

## What You Can Do

### ✅ Add Your First Expense
1. Fill in the form at the top
2. Enter date, amount, category, and description
3. Click "Add Expense"

### ✅ View Analytics
- See summary cards with total spending, monthly totals, and top categories
- View pie and bar charts showing spending by category

### ✅ Filter & Search
- Search expenses by description
- Filter by category
- Filter by date range

### ✅ Edit & Delete
- Click the pencil icon to edit an expense
- Click the trash icon to delete (with confirmation)

### ✅ Export Data
- Click "Export CSV" in the header to download your data

## Quick Tips

- **All data is stored locally** in your browser (localStorage)
- **Data persists** between sessions
- **No backend required** - everything runs in your browser
- **Responsive design** works on mobile and desktop

## File Structure

```
expense-tracker/
├── app/
│   ├── page.tsx           # Main app component
│   └── layout.tsx         # App layout
├── components/
│   ├── ExpenseForm.tsx    # Add/edit expenses
│   ├── ExpenseList.tsx    # List with filters
│   ├── Dashboard.tsx      # Summary cards
│   └── ExpenseCharts.tsx  # Analytics charts
├── lib/
│   ├── storage.ts         # localStorage functions
│   └── utils.ts           # Helper functions
└── types/
    └── expense.ts         # TypeScript types
```

## Testing the App

Try these actions to see all features:
1. ➕ Add 5-10 expenses in different categories
2. 🔍 Search for an expense
3. 🎯 Filter by category
4. 📅 Filter by date range
5. ✏️ Edit an expense
6. 🗑️ Delete an expense
7. 📊 View the charts
8. 💾 Export to CSV
9. 🔄 Refresh the page (data persists!)

## Need Help?

- Read the full **README.md** for detailed documentation
- Check **CLAUDE.md** for technical architecture details
- All code is well-commented and TypeScript provides type hints

---

**Enjoy tracking your expenses!** 💰
