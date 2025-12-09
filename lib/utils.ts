import { type ClassValue, clsx } from 'clsx';
import { Expense, Category, SpendingSummary } from '@/types/expense';
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(date: string): string {
  try {
    return format(parseISO(date), 'MMM dd, yyyy');
  } catch {
    return date;
  }
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function calculateSummary(expenses: Expense[]): SpendingSummary {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const monthlyExpenses = expenses.filter(exp => {
    try {
      const expDate = parseISO(exp.date);
      return isWithinInterval(expDate, { start: monthStart, end: monthEnd });
    } catch {
      return false;
    }
  });

  const monthlyTotal = monthlyExpenses.reduce((sum, exp) => sum + exp.amount, 0);

  const categoryBreakdown: Record<Category, number> = {
    Food: 0,
    Transportation: 0,
    Entertainment: 0,
    Shopping: 0,
    Bills: 0,
    Other: 0,
  };

  expenses.forEach(exp => {
    categoryBreakdown[exp.category] += exp.amount;
  });

  const topCategory = (Object.entries(categoryBreakdown) as [Category, number][]).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: 'Other' as Category, amount: 0 }
  );

  return {
    total,
    monthlyTotal,
    categoryBreakdown,
    topCategory,
  };
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const rows = expenses.map(exp => [
    exp.date,
    exp.category,
    exp.description,
    exp.amount.toString(),
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToJSON(expenses: Expense[]): void {
  const summary = calculateSummary(expenses);

  const exportData = {
    exportDate: new Date().toISOString(),
    totalExpenses: expenses.length,
    summary: {
      totalAmount: summary.total,
      monthlyTotal: summary.monthlyTotal,
      topCategory: summary.topCategory,
      categoryBreakdown: summary.categoryBreakdown,
    },
    expenses: expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  };

  const jsonContent = JSON.stringify(exportData, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);

  link.setAttribute('href', url);
  link.setAttribute('download', `expenses-${format(new Date(), 'yyyy-MM-dd')}.json`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#10b981',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#ec4899',
  Bills: '#f59e0b',
  Other: '#6b7280',
};

export const CATEGORIES: Category[] = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Other'];
