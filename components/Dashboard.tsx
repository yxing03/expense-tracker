'use client';

import { Expense } from '@/types/expense';
import { calculateSummary, formatCurrency } from '@/lib/utils';
import { DollarSign, TrendingUp, Calendar, PieChart } from 'lucide-react';

interface DashboardProps {
  expenses: Expense[];
}

export default function Dashboard({ expenses }: DashboardProps) {
  const summary = calculateSummary(expenses);

  const cards = [
    {
      title: 'Total Spending',
      value: formatCurrency(summary.total),
      icon: DollarSign,
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthlyTotal),
      icon: Calendar,
      color: 'bg-green-500',
      textColor: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Top Category',
      value: summary.topCategory.category,
      subValue: formatCurrency(summary.topCategory.amount),
      icon: PieChart,
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Total Expenses',
      value: expenses.length.toString(),
      icon: TrendingUp,
      color: 'bg-orange-500',
      textColor: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${card.bgColor} p-3 rounded-lg`}>
                <Icon className={card.textColor} size={24} />
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{card.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{card.value}</p>
            {card.subValue && (
              <p className="text-sm text-gray-500 mt-1">{card.subValue}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
