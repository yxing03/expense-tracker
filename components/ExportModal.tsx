'use client';

import { useState, useMemo } from 'react';
import { Expense, Category } from '@/types/expense';
import { formatDate, formatCurrency, CATEGORIES } from '@/lib/utils';
import { X, Download, FileText, FileJson, FileSpreadsheet, Calendar, Filter, Eye, Loader2 } from 'lucide-react';
import { format as formatDateFn, parseISO, isWithinInterval } from 'date-fns';

interface ExportModalProps {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
}

type ExportFormat = 'csv' | 'json' | 'pdf';

export default function ExportModal({ expenses, isOpen, onClose }: ExportModalProps) {
  const [format, setFormat] = useState<ExportFormat>('csv');
  const [filename, setFilename] = useState('expense-export');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([...CATEGORIES]);
  const [showPreview, setShowPreview] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Filter expenses based on date range and categories
  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      // Category filter
      if (!selectedCategories.includes(expense.category)) {
        return false;
      }

      // Date range filter
      if (startDate || endDate) {
        try {
          const expenseDate = parseISO(expense.date);

          if (startDate && endDate) {
            const start = parseISO(startDate);
            const end = parseISO(endDate);
            return isWithinInterval(expenseDate, { start, end });
          } else if (startDate) {
            const start = parseISO(startDate);
            return expenseDate >= start;
          } else if (endDate) {
            const end = parseISO(endDate);
            return expenseDate <= end;
          }
        } catch {
          return false;
        }
      }

      return true;
    });
  }, [expenses, startDate, endDate, selectedCategories]);

  const totalAmount = useMemo(() => {
    return filteredExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [filteredExpenses]);

  const handleCategoryToggle = (category: Category) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const handleSelectAllCategories = () => {
    setSelectedCategories([...CATEGORIES]);
  };

  const handleDeselectAllCategories = () => {
    setSelectedCategories([]);
  };

  const handleExport = async () => {
    if (filteredExpenses.length === 0) {
      alert('No expenses to export with the current filters');
      return;
    }

    setIsExporting(true);

    // Simulate processing time for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      switch (format) {
        case 'csv':
          exportToCSV();
          break;
        case 'json':
          exportToJSON();
          break;
        case 'pdf':
          await exportToPDF();
          break;
      }

      // Success notification
      alert(`Successfully exported ${filteredExpenses.length} expense${filteredExpenses.length === 1 ? '' : 's'} as ${format.toUpperCase()}!`);
      onClose();
    } catch (error) {
      alert('Export failed. Please try again.');
      console.error('Export error:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Category', 'Description', 'Amount'];
    const rows = filteredExpenses.map(exp => [
      exp.date,
      exp.category,
      exp.description,
      exp.amount.toString(),
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    downloadFile(csvContent, `${filename}.csv`, 'text/csv');
  };

  const exportToJSON = () => {
    const jsonContent = JSON.stringify({
      exportDate: new Date().toISOString(),
      filters: {
        startDate: startDate || null,
        endDate: endDate || null,
        categories: selectedCategories,
      },
      summary: {
        totalExpenses: filteredExpenses.length,
        totalAmount: totalAmount,
      },
      expenses: filteredExpenses,
    }, null, 2);

    downloadFile(jsonContent, `${filename}.json`, 'application/json');
  };

  const exportToPDF = async () => {
    // Dynamic import to avoid SSR issues
    const { default: jsPDF } = await import('jspdf');
    const { default: autoTable } = await import('jspdf-autotable');

    const doc = new jsPDF();

    // Title
    doc.setFontSize(20);
    doc.text('Expense Report', 14, 22);

    // Export info
    doc.setFontSize(10);
    doc.text(`Export Date: ${formatDateFn(new Date(), 'MMM dd, yyyy HH:mm')}`, 14, 32);

    if (startDate || endDate) {
      const dateRange = `Date Range: ${startDate ? formatDateFn(parseISO(startDate), 'MMM dd, yyyy') : 'Start'} - ${endDate ? formatDateFn(parseISO(endDate), 'MMM dd, yyyy') : 'End'}`;
      doc.text(dateRange, 14, 38);
    }

    // Summary
    doc.setFontSize(12);
    doc.text(`Total Expenses: ${filteredExpenses.length}`, 14, startDate || endDate ? 48 : 42);
    doc.text(`Total Amount: ${formatCurrency(totalAmount)}`, 14, startDate || endDate ? 54 : 48);

    // Table
    autoTable(doc, {
      startY: startDate || endDate ? 62 : 56,
      head: [['Date', 'Category', 'Description', 'Amount']],
      body: filteredExpenses.map(exp => [
        formatDate(exp.date),
        exp.category,
        exp.description,
        formatCurrency(exp.amount),
      ]),
      theme: 'grid',
      headStyles: { fillColor: [37, 99, 235] },
      styles: { fontSize: 9 },
    });

    doc.save(`${filename}.pdf`);
  };

  const downloadFile = (content: string, fileName: string, mimeType: string) => {
    const blob = new Blob([content], { type: `${mimeType};charset=utf-8;` });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white bg-opacity-20 p-2 rounded-lg">
              <Download className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Advanced Export</h2>
              <p className="text-blue-100 text-sm">Customize and export your expense data</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="space-y-6">
            {/* Export Format */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Export Format
              </label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setFormat('csv')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    format === 'csv'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <FileSpreadsheet size={28} />
                  <span className="font-medium">CSV</span>
                  <span className="text-xs text-center">Spreadsheet format</span>
                </button>
                <button
                  onClick={() => setFormat('json')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    format === 'json'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <FileJson size={28} />
                  <span className="font-medium">JSON</span>
                  <span className="text-xs text-center">Structured data</span>
                </button>
                <button
                  onClick={() => setFormat('pdf')}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                    format === 'pdf'
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <FileText size={28} />
                  <span className="font-medium">PDF</span>
                  <span className="text-xs text-center">Printable report</span>
                </button>
              </div>
            </div>

            {/* Filename */}
            <div>
              <label htmlFor="filename" className="block text-sm font-semibold text-gray-700 mb-2">
                Filename
              </label>
              <input
                id="filename"
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="expense-export"
              />
              <p className="text-xs text-gray-500 mt-1">
                File extension will be added automatically
              </p>
            </div>

            {/* Date Range Filter */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                <Calendar size={16} />
                Date Range Filter
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="startDate" className="block text-xs text-gray-600 mb-1">
                    Start Date
                  </label>
                  <input
                    id="startDate"
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="endDate" className="block text-xs text-gray-600 mb-1">
                    End Date
                  </label>
                  <input
                    id="endDate"
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              {(startDate || endDate) && (
                <button
                  onClick={() => {
                    setStartDate('');
                    setEndDate('');
                  }}
                  className="text-sm text-blue-600 hover:text-blue-700 mt-2"
                >
                  Clear date filters
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <Filter size={16} />
                  Category Filter
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={handleSelectAllCategories}
                    className="text-xs text-blue-600 hover:text-blue-700"
                  >
                    Select All
                  </button>
                  <span className="text-xs text-gray-400">|</span>
                  <button
                    onClick={handleDeselectAllCategories}
                    className="text-xs text-blue-600 hover:text-blue-700"
                  >
                    Deselect All
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map(category => (
                  <label
                    key={category}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all ${
                      selectedCategories.includes(category)
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm">{category}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Export Summary */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-gray-700 mb-3">Export Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-600">Records to Export</p>
                  <p className="text-2xl font-bold text-blue-700">{filteredExpenses.length}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Total Amount</p>
                  <p className="text-2xl font-bold text-blue-700">{formatCurrency(totalAmount)}</p>
                </div>
              </div>
              {filteredExpenses.length === 0 && (
                <p className="text-sm text-amber-600 mt-2">
                  No expenses match the current filters
                </p>
              )}
            </div>

            {/* Preview Toggle */}
            <div>
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                <Eye size={16} />
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
            </div>

            {/* Preview Table */}
            {showPreview && filteredExpenses.length > 0 && (
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                  <h3 className="text-sm font-semibold text-gray-700">Data Preview</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b border-gray-200 sticky top-0">
                      <tr>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Date</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Category</th>
                        <th className="px-4 py-2 text-left font-medium text-gray-700">Description</th>
                        <th className="px-4 py-2 text-right font-medium text-gray-700">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredExpenses.slice(0, 10).map((expense) => (
                        <tr key={expense.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="px-4 py-2">{formatDate(expense.date)}</td>
                          <td className="px-4 py-2">{expense.category}</td>
                          <td className="px-4 py-2 truncate max-w-xs">{expense.description}</td>
                          <td className="px-4 py-2 text-right">{formatCurrency(expense.amount)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredExpenses.length > 10 && (
                    <div className="bg-gray-50 px-4 py-2 text-xs text-gray-600 text-center">
                      Showing 10 of {filteredExpenses.length} expenses
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting || filteredExpenses.length === 0}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isExporting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Exporting...
              </>
            ) : (
              <>
                <Download size={18} />
                Export {format.toUpperCase()}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
