'use client';

import { useState, useEffect } from 'react';
import { Expense } from '@/types/expense';
import { storage } from '@/lib/storage';
import ExpenseForm from '@/components/ExpenseForm';
import ExpenseList from '@/components/ExpenseList';
import Dashboard from '@/components/Dashboard';
import ExpenseCharts from '@/components/ExpenseCharts';
import CloudExportHub from '@/components/CloudExportHub';
import { Cloud, Wallet } from 'lucide-react';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCloudHubOpen, setIsCloudHubOpen] = useState(false);

  useEffect(() => {
    const loadedExpenses = storage.getExpenses();
    setExpenses(loadedExpenses);
    setIsLoading(false);
  }, []);

  const handleAddExpense = (expense: Expense) => {
    storage.addExpense(expense);
    setExpenses(storage.getExpenses());
  };

  const handleUpdateExpense = (expense: Expense) => {
    storage.updateExpense(expense.id, expense);
    setExpenses(storage.getExpenses());
    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    if (confirm('Are you sure you want to delete this expense?')) {
      storage.deleteExpense(id);
      setExpenses(storage.getExpenses());
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingExpense(null);
  };

  const handleOpenCloudHub = () => {
    if (expenses.length === 0) {
      alert('No expenses to export');
      return;
    }
    setIsCloudHubOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wallet className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Expense Tracker</h1>
                <p className="text-sm text-gray-600">Manage your personal finances</p>
              </div>
            </div>
            <button
              onClick={handleOpenCloudHub}
              disabled={expenses.length === 0}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white px-6 py-3 rounded-xl hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              <Cloud size={20} />
              Cloud Export Hub
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        <Dashboard expenses={expenses} />

        {/* Expense Form */}
        <div className="mb-8">
          <ExpenseForm
            onSubmit={editingExpense ? handleUpdateExpense : handleAddExpense}
            onCancel={editingExpense ? handleCancelEdit : undefined}
            initialData={editingExpense || undefined}
            isEditing={!!editingExpense}
          />
        </div>

        {/* Charts */}
        {expenses.length > 0 && (
          <div className="mb-8">
            <ExpenseCharts expenses={expenses} />
          </div>
        )}

        {/* Expense List */}
        <ExpenseList
          expenses={expenses}
          onDelete={handleDeleteExpense}
          onEdit={handleEditExpense}
        />
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            © 2025 Expense Tracker. Built with Next.js and TypeScript.
          </p>
        </div>
      </footer>

      {/* Cloud Export Hub */}
      <CloudExportHub
        expenses={expenses}
        isOpen={isCloudHubOpen}
        onClose={() => setIsCloudHubOpen(false)}
      />
    </main>
  );
}
