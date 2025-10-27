'use client';

import { useState, useMemo } from 'react';
import { Expense, Category } from '@/types/expense';
import { formatCurrency, formatDate } from '@/lib/utils';
import {
  X,
  Cloud,
  Mail,
  Calendar,
  History,
  Share2,
  FileText,
  Settings,
  CheckCircle2,
  Clock,
  Link2,
  QrCode,
  Zap,
  CloudUpload,
  FileSpreadsheet,
  HardDrive,
  Users,
  Bell,
  ChevronRight,
  Download,
  RefreshCw,
  TrendingUp,
  PieChart,
  DollarSign,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface CloudExportHubProps {
  expenses: Expense[];
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'quick-share' | 'integrations' | 'templates' | 'schedule' | 'history';

type IntegrationType = 'google-sheets' | 'email' | 'dropbox' | 'onedrive' | 'notion' | 'airtable';

type TemplateType = 'tax-report' | 'monthly-summary' | 'category-analysis' | 'budget-review';

interface ExportHistory {
  id: string;
  type: string;
  destination: string;
  timestamp: string;
  recordCount: number;
  status: 'completed' | 'processing' | 'failed';
}

interface ExportTemplate {
  id: TemplateType;
  name: string;
  description: string;
  icon: any;
  format: string;
  fields: string[];
}

const EXPORT_TEMPLATES: ExportTemplate[] = [
  {
    id: 'tax-report',
    name: 'Tax Report',
    description: 'IRS-ready expense report with categories and totals',
    icon: DollarSign,
    format: 'PDF',
    fields: ['Date', 'Category', 'Description', 'Amount', 'Tax Deductible'],
  },
  {
    id: 'monthly-summary',
    name: 'Monthly Summary',
    description: 'Executive summary with charts and trends',
    icon: TrendingUp,
    format: 'PDF + Charts',
    fields: ['Month', 'Total', 'By Category', 'Trends', 'Insights'],
  },
  {
    id: 'category-analysis',
    name: 'Category Analysis',
    description: 'Deep dive into spending patterns by category',
    icon: PieChart,
    format: 'Excel + Charts',
    fields: ['Category', 'Total', 'Count', 'Average', 'Percentage'],
  },
  {
    id: 'budget-review',
    name: 'Budget Review',
    description: 'Compare actual vs budget with recommendations',
    icon: FileText,
    format: 'PDF',
    fields: ['Category', 'Budget', 'Actual', 'Variance', 'Status'],
  },
];

export default function CloudExportHub({ expenses, isOpen, onClose }: CloudExportHubProps) {
  const [activeTab, setActiveTab] = useState<TabType>('quick-share');
  const [selectedIntegration, setSelectedIntegration] = useState<IntegrationType | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null);
  const [shareLink, setShareLink] = useState<string>('');
  const [showQRCode, setShowQRCode] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [emailAddress, setEmailAddress] = useState('');
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleFrequency, setScheduleFrequency] = useState('weekly');

  // Simulated export history
  const [exportHistory] = useState<ExportHistory[]>([
    {
      id: '1',
      type: 'Google Sheets',
      destination: 'Monthly Expenses 2025',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      recordCount: 42,
      status: 'completed',
    },
    {
      id: '2',
      type: 'Email',
      destination: 'user@example.com',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      recordCount: 38,
      status: 'completed',
    },
    {
      id: '3',
      type: 'Dropbox',
      destination: '/Expenses/2025/january.csv',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      recordCount: 45,
      status: 'completed',
    },
  ]);

  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  const handleGenerateShareLink = () => {
    setIsExporting(true);
    setTimeout(() => {
      const mockLink = `https://expensetracker.app/share/${Math.random().toString(36).substring(7)}`;
      setShareLink(mockLink);
      setIsExporting(false);
    }, 1000);
  };

  const handleIntegrationExport = (integration: IntegrationType) => {
    setIsExporting(true);
    setSelectedIntegration(integration);
    setTimeout(() => {
      alert(`✅ Successfully exported to ${integration.replace('-', ' ').toUpperCase()}!\n\nYour expenses are now synced and accessible.`);
      setIsExporting(false);
    }, 2000);
  };

  const handleTemplateExport = (template: TemplateType) => {
    setIsExporting(true);
    setSelectedTemplate(template);
    setTimeout(() => {
      const templateName = EXPORT_TEMPLATES.find(t => t.id === template)?.name;
      alert(`✅ ${templateName} generated successfully!\n\nYour report is ready for download.`);
      setIsExporting(false);
      setSelectedTemplate(null);
    }, 2000);
  };

  const handleEmailExport = () => {
    if (!emailAddress) {
      alert('Please enter an email address');
      return;
    }
    setIsExporting(true);
    setTimeout(() => {
      alert(`✅ Expense report sent to ${emailAddress}!\n\nCheck your inbox in a few minutes.`);
      setIsExporting(false);
      setEmailAddress('');
    }, 1500);
  };

  const handleScheduleSave = () => {
    alert(`✅ Automatic backup scheduled!\n\nYour expenses will be exported ${scheduleFrequency} to your connected services.`);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('✅ Link copied to clipboard!');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header with Cloud Theme */}
        <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 px-6 py-5 flex items-center justify-between relative overflow-hidden">
          <div className="absolute inset-0 bg-white opacity-10">
            <div className="absolute top-4 right-10 w-32 h-32 bg-white rounded-full opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-10 w-40 h-40 bg-white rounded-full opacity-20 blur-3xl"></div>
          </div>
          <div className="flex items-center gap-3 relative z-10">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl backdrop-blur-sm">
              <Cloud className="text-white" size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">Cloud Export Hub</h2>
              <p className="text-purple-100 text-sm">Share, sync, and export anywhere</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors relative z-10"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 bg-gray-50">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('quick-share')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'quick-share'
                  ? 'border-purple-600 text-purple-600 bg-white'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <Share2 size={18} />
              Quick Share
            </button>
            <button
              onClick={() => setActiveTab('integrations')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'integrations'
                  ? 'border-purple-600 text-purple-600 bg-white'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <Zap size={18} />
              Integrations
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'templates'
                  ? 'border-purple-600 text-purple-600 bg-white'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <FileText size={18} />
              Templates
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'schedule'
                  ? 'border-purple-600 text-purple-600 bg-white'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <Calendar size={18} />
              Auto Backup
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 whitespace-nowrap ${
                activeTab === 'history'
                  ? 'border-purple-600 text-purple-600 bg-white'
                  : 'border-transparent text-gray-600 hover:text-purple-600'
              }`}
            >
              <History size={18} />
              History
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Quick Share Tab */}
          {activeTab === 'quick-share' && (
            <div className="space-y-6 max-w-3xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Share Your Data Instantly</h3>
                <p className="text-gray-600">Generate secure links or QR codes to share your expense data</p>
              </div>

              {/* Email Export Card */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-600 p-3 rounded-lg">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Email Report</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Send a formatted expense report directly to your inbox
                    </p>
                    <div className="flex gap-3">
                      <input
                        type="email"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        placeholder="your@email.com"
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <button
                        onClick={handleEmailExport}
                        disabled={isExporting}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        {isExporting ? <RefreshCw size={16} className="animate-spin" /> : <Mail size={16} />}
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Shareable Link Card */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-600 p-3 rounded-lg">
                    <Link2 className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Shareable Link</h4>
                    <p className="text-sm text-gray-600 mb-4">
                      Create a secure link that others can view (expires in 7 days)
                    </p>
                    {!shareLink ? (
                      <button
                        onClick={handleGenerateShareLink}
                        disabled={isExporting}
                        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                        {isExporting ? <RefreshCw size={16} className="animate-spin" /> : <Zap size={16} />}
                        Generate Link
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={shareLink}
                            readOnly
                            className="flex-1 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm"
                          />
                          <button
                            onClick={() => copyToClipboard(shareLink)}
                            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                          >
                            Copy
                          </button>
                        </div>
                        <button
                          onClick={() => setShowQRCode(!showQRCode)}
                          className="text-purple-600 hover:text-purple-700 text-sm flex items-center gap-1"
                        >
                          <QrCode size={16} />
                          {showQRCode ? 'Hide' : 'Show'} QR Code
                        </button>
                        {showQRCode && (
                          <div className="flex justify-center p-4 bg-white rounded-lg border-2 border-purple-200">
                            <QRCodeSVG value={shareLink} size={200} />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{expenses.length}</div>
                  <div className="text-sm text-gray-600">Total Records</div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{formatCurrency(totalAmount)}</div>
                  <div className="text-sm text-gray-600">Total Amount</div>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">{exportHistory.length}</div>
                  <div className="text-sm text-gray-600">Past Exports</div>
                </div>
              </div>
            </div>
          )}

          {/* Integrations Tab */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Cloud Integrations</h3>
                <p className="text-gray-600">Connect your expense data to your favorite tools and services</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Google Sheets */}
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <FileSpreadsheet className="text-green-600" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-gray-900">Google Sheets</h4>
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Connected</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Export to a live spreadsheet with auto-sync
                      </p>
                      <button
                        onClick={() => handleIntegrationExport('google-sheets')}
                        disabled={isExporting && selectedIntegration === 'google-sheets'}
                        className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center gap-1"
                      >
                        {isExporting && selectedIntegration === 'google-sheets' ? (
                          <>
                            <RefreshCw size={16} className="animate-spin" />
                            Exporting...
                          </>
                        ) : (
                          <>
                            <CloudUpload size={16} />
                            Export Now
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Dropbox */}
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-blue-400 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <HardDrive className="text-blue-600" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-gray-900">Dropbox</h4>
                        <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">Connected</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Save files directly to your Dropbox folder
                      </p>
                      <button
                        onClick={() => handleIntegrationExport('dropbox')}
                        disabled={isExporting && selectedIntegration === 'dropbox'}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                      >
                        {isExporting && selectedIntegration === 'dropbox' ? (
                          <>
                            <RefreshCw size={16} className="animate-spin" />
                            Exporting...
                          </>
                        ) : (
                          <>
                            <CloudUpload size={16} />
                            Export Now
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* OneDrive */}
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-indigo-400 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="bg-indigo-100 p-3 rounded-lg">
                      <Cloud className="text-indigo-600" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-gray-900">OneDrive</h4>
                        <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">Setup Required</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Sync with Microsoft OneDrive storage
                      </p>
                      <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm flex items-center gap-1">
                        <Settings size={16} />
                        Connect Account
                      </button>
                    </div>
                  </div>
                </div>

                {/* Notion */}
                <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-lg transition-all cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <FileText className="text-purple-600" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-gray-900">Notion</h4>
                        <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">Setup Required</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        Create database entries in your workspace
                      </p>
                      <button className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1">
                        <Settings size={16} />
                        Connect Account
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Integration Benefits */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6 mt-8">
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="text-purple-600" size={20} />
                  Why Use Cloud Integrations?
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="text-green-600 mt-0.5" size={16} />
                    <span className="text-gray-700">Real-time sync across all devices</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="text-green-600 mt-0.5" size={16} />
                    <span className="text-gray-700">Automatic backup and version control</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="text-green-600 mt-0.5" size={16} />
                    <span className="text-gray-700">Collaborate with team members</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Templates Tab */}
          {activeTab === 'templates' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Export Templates</h3>
                <p className="text-gray-600">Pre-configured reports for different use cases</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {EXPORT_TEMPLATES.map((template) => (
                  <div
                    key={template.id}
                    className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-purple-400 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-to-br from-purple-100 to-blue-100 p-4 rounded-xl">
                        <template.icon className="text-purple-600" size={32} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">{template.name}</h4>
                        <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full">
                            {template.format}
                          </span>
                          <span className="text-xs text-gray-500">{template.fields.length} fields</span>
                        </div>
                        <button
                          onClick={() => handleTemplateExport(template.id)}
                          disabled={isExporting && selectedTemplate === template.id}
                          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors text-sm flex items-center gap-2 disabled:opacity-50"
                        >
                          {isExporting && selectedTemplate === template.id ? (
                            <>
                              <RefreshCw size={16} className="animate-spin" />
                              Generating...
                            </>
                          ) : (
                            <>
                              <Download size={16} />
                              Generate Report
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Custom Template Teaser */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 p-3 rounded-lg">
                      <Zap className="text-amber-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Create Custom Templates</h4>
                      <p className="text-sm text-gray-600">Build your own export templates with custom fields and formatting</p>
                    </div>
                  </div>
                  <button className="bg-amber-600 text-white px-4 py-2 rounded-lg hover:bg-amber-700 transition-colors text-sm font-medium">
                    Upgrade to Pro
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Schedule Tab */}
          {activeTab === 'schedule' && (
            <div className="space-y-6 max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Automatic Backup</h3>
                <p className="text-gray-600">Never lose your data - set up automatic exports</p>
              </div>

              {/* Enable Toggle */}
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <Bell className="text-purple-600" size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Enable Automatic Backups</h4>
                      <p className="text-sm text-gray-600">Schedule regular exports to your connected services</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setScheduleEnabled(!scheduleEnabled)}
                    className={`relative w-14 h-8 rounded-full transition-colors ${
                      scheduleEnabled ? 'bg-purple-600' : 'bg-gray-300'
                    }`}
                  >
                    <div
                      className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                        scheduleEnabled ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {scheduleEnabled && (
                  <div className="space-y-4 pt-4 border-t border-gray-200">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Backup Frequency
                      </label>
                      <select
                        value={scheduleFrequency}
                        onChange={(e) => setScheduleFrequency(e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="daily">Daily at 11:00 PM</option>
                        <option value="weekly">Weekly on Sunday</option>
                        <option value="monthly">Monthly on 1st</option>
                        <option value="realtime">Real-time (every change)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Export Destinations
                      </label>
                      <div className="space-y-2">
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 rounded" />
                          <span className="text-sm">Google Sheets</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" defaultChecked className="w-4 h-4 text-purple-600 rounded" />
                          <span className="text-sm">Dropbox</span>
                        </label>
                        <label className="flex items-center gap-2">
                          <input type="checkbox" className="w-4 h-4 text-purple-600 rounded" />
                          <span className="text-sm">Email me a copy</span>
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={handleScheduleSave}
                      className="w-full bg-purple-600 text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
                    >
                      Save Backup Settings
                    </button>
                  </div>
                )}
              </div>

              {/* Next Backup Info */}
              {scheduleEnabled && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="text-green-600 mt-0.5" size={24} />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Backup Scheduled</h4>
                      <p className="text-sm text-gray-600">
                        Next automatic export: <span className="font-medium">Today at 11:00 PM</span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* History Tab */}
          {activeTab === 'history' && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Export History</h3>
                <p className="text-gray-600">Track all your past exports and downloads</p>
              </div>

              <div className="space-y-3">
                {exportHistory.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="bg-purple-100 p-3 rounded-lg">
                          {item.status === 'completed' && <CheckCircle2 className="text-green-600" size={24} />}
                          {item.status === 'processing' && <RefreshCw className="text-blue-600 animate-spin" size={24} />}
                          {item.status === 'failed' && <X className="text-red-600" size={24} />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-gray-900">{item.type}</h4>
                            <span
                              className={`text-xs px-2 py-1 rounded-full ${
                                item.status === 'completed'
                                  ? 'bg-green-100 text-green-700'
                                  : item.status === 'processing'
                                  ? 'bg-blue-100 text-blue-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{item.destination}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {formatDate(item.timestamp)}
                            </span>
                            <span>{item.recordCount} records</span>
                          </div>
                        </div>
                      </div>
                      <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1">
                        View
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Stats */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Export Statistics</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">{exportHistory.length}</div>
                    <div className="text-sm text-gray-600">Total Exports</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {exportHistory.filter(h => h.status === 'completed').length}
                    </div>
                    <div className="text-sm text-gray-600">Successful</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      {exportHistory.reduce((sum, h) => sum + h.recordCount, 0)}
                    </div>
                    <div className="text-sm text-gray-600">Records Exported</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users size={16} />
            <span>Shared with <strong>0 people</strong></span>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
