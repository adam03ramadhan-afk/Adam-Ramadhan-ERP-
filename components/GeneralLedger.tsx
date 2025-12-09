import React from 'react';
import { JournalEntry, TransactionType } from '../types';
import { FileText, Download, Filter, SearchX } from 'lucide-react';

interface GeneralLedgerProps {
  entries: JournalEntry[];
}

const GeneralLedger: React.FC<GeneralLedgerProps> = ({ entries }) => {
  const handleExportCSV = () => {
    const headers = ['Ref ID', 'Date', 'Description', 'Category', 'Type', 'Amount', 'Status'];
    const csvContent = [
      headers.join(','),
      ...entries.map(e => 
        [
          e.id, 
          e.date, 
          `"${e.description.replace(/"/g, '""')}"`, 
          e.category, 
          e.type, 
          e.amount, 
          e.status
        ].join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `ledger_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">General Ledger</h2>
          <p className="text-slate-500 text-sm">Real-time financial transaction records</p>
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 text-sm font-medium transition-colors">
                <Filter size={16} /> Filter
            </button>
            <button 
              onClick={handleExportCSV}
              className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 text-sm font-medium transition-colors"
            >
                <Download size={16} /> Export CSV
            </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Ref ID</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Description</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4 text-right">Amount</th>
                <th className="px-6 py-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center gap-2">
                        <SearchX size={32} className="text-slate-300" />
                        <p>No transactions found matching your search.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                entries.map((entry) => (
                <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{entry.id}</td>
                  <td className="px-6 py-4 text-slate-600">{entry.date}</td>
                  <td className="px-6 py-4 text-slate-800 font-medium">
                    <div className="flex items-center gap-2">
                        <FileText size={14} className="text-slate-400"/>
                        {entry.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <span className="px-2 py-1 bg-slate-100 rounded text-xs font-semibold text-slate-600">
                        {entry.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      entry.type === TransactionType.CREDIT 
                        ? 'bg-emerald-100 text-emerald-700' 
                        : 'bg-rose-100 text-rose-700'
                    }`}>
                      {entry.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-mono font-medium text-slate-800">
                    ${entry.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="flex h-2 w-2 mx-auto rounded-full bg-emerald-500 ring-4 ring-emerald-100"></span>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GeneralLedger;