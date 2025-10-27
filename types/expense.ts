export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

export interface Expense {
  id: string;
  date: string;
  amount: number;
  category: Category;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  date: string;
  amount: string;
  category: Category;
  description: string;
}

export interface ExpenseFilters {
  startDate?: string;
  endDate?: string;
  category?: Category | 'All';
  searchQuery?: string;
}

export interface SpendingSummary {
  total: number;
  monthlyTotal: number;
  categoryBreakdown: Record<Category, number>;
  topCategory: {
    category: Category;
    amount: number;
  };
}
