import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Package, 
  Bot, 
  Bell, 
  Search, 
  Menu,
  ChevronRight
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import GeneralLedger from './components/GeneralLedger';
import Inventory from './components/Inventory';
import AIAssistant from './components/AIAssistant';
import { JournalEntry, InventoryItem, ViewState, TransactionType, FinancialMetric } from './types';

// --- INITIAL MOCK DATA ---
const INITIAL_ENTRIES: JournalEntry[] = [
  { id: 'TXN-1001', date: '2023-10-24', description: 'Client Payment - ACME Corp', amount: 15000, type: TransactionType.CREDIT, category: 'Revenue', status: 'POSTED' },
  { id: 'TXN-1002', date: '2023-10-25', description: 'Server Hosting Fees', amount: 2500, type: TransactionType.DEBIT, category: 'Opex', status: 'POSTED' },
  { id: 'TXN-1003', date: '2023-10-26', description: 'Consulting Revenue - Stark Ind', amount: 45000, type: TransactionType.CREDIT, category: 'Revenue', status: 'POSTED' },
  { id: 'TXN-1004', date: '2023-10-27', description: 'Office Supplies Bulk', amount: 1200, type: TransactionType.DEBIT, category: 'Opex', status: 'PENDING' },
  { id: 'TXN-1005', date: '2023-10-28', description: 'New Workstations (5)', amount: 12500, type: TransactionType.DEBIT, category: 'CapEx', status: 'POSTED' },
];

const INITIAL_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', name: 'ErgoChair Pro', sku: 'EC-2024', category: 'Furniture', quantity: 45, unitPrice: 350, reorderLevel: 10, lastUpdated: '2023-10-20' },
  { id: 'INV-002', name: 'Adam.R Desk Lamp', sku: 'AR-500', category: 'Lighting', quantity: 8, unitPrice: 45, reorderLevel: 15, lastUpdated: '2023-10-21' },
  { id: 'INV-003', name: 'Monitor Arm Dual', sku: 'MA-2X', category: 'Accessories', quantity: 120, unitPrice: 89, reorderLevel: 20, lastUpdated: '2023-10-22' },
  { id: 'INV-004', name: 'Standing Desk Frame', sku: 'SD-MOT', category: 'Furniture', quantity: 12, unitPrice: 450, reorderLevel: 10, lastUpdated: '2023-10-23' },
];

const CHART_DATA = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
  { name: 'Jul', revenue: 3490, expenses: 4300 },
];

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  // Dynamic State
  const [entries, setEntries] = useState<JournalEntry[]>(INITIAL_ENTRIES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [searchTerm, setSearchTerm] = useState('');
  const [metrics, setMetrics] = useState<FinancialMetric[]>([]);

  // Calculate Real-time Metrics
  useEffect(() => {
    const totalRevenue = entries
      .filter(e => e.type === TransactionType.CREDIT)
      .reduce((acc, curr) => acc + curr.amount, 0);

    const totalExpenses = entries
      .filter(e => e.type === TransactionType.DEBIT)
      .reduce((acc, curr) => acc + curr.amount, 0);

    const netProfit = totalRevenue - totalExpenses;
    const margin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    setMetrics([
      { label: 'Total Revenue', value: totalRevenue, trend: 12.5, trendDirection: 'up' },
      { label: 'Total Expenses', value: totalExpenses, trend: 4.2, trendDirection: 'down' },
      { label: 'Net Profit Margin', value: Number(margin.toFixed(1)), trend: 8.1, trendDirection: 'up' },
      { label: 'Active SKU Count', value: inventory.length, trend: 2.4, trendDirection: 'up' },
    ]);
  }, [entries, inventory]);

  // Handlers
  const handleAddInventory = (newItem: Omit<InventoryItem, 'id' | 'lastUpdated'>) => {
    const item: InventoryItem = {
      ...newItem,
      id: `INV-${Math.floor(1000 + Math.random() * 9000)}`,
      lastUpdated: new Date().toISOString().split('T')[0]
    };
    setInventory(prev => [...prev, item]);
  };

  // Filter Data based on Search
  const filteredEntries = entries.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const NavItem: React.FC<{ view: ViewState; icon: React.ReactNode; label: string }> = ({ view, icon, label }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
        currentView === view 
          ? 'bg-slate-800 text-white shadow-lg shadow-slate-900/20' 
          : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
      }`}
    >
      <div className={`${currentView === view ? 'text-emerald-400' : 'text-slate-500 group-hover:text-emerald-400'}`}>
        {icon}
      </div>
      <span className="font-medium">{label}</span>
      {currentView === view && <ChevronRight className="ml-auto opacity-50" size={16} />}
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-72' : 'w-20'} bg-slate-900 flex flex-col transition-all duration-300 ease-in-out z-20 shadow-2xl`}
      >
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="h-10 w-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-lg flex items-center justify-center shrink-0 shadow-lg shadow-emerald-900/20">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          {isSidebarOpen && (
            <div>
              <h1 className="text-white font-bold text-lg tracking-tight">Adam.R ERP</h1>
              <p className="text-slate-500 text-xs uppercase tracking-wider">Enterprise Edition</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            {isSidebarOpen ? 'Main Modules' : '...'}
          </div>
          <NavItem view="DASHBOARD" icon={<LayoutDashboard size={20} />} label="Executive Dashboard" />
          <NavItem view="LEDGER" icon={<BookOpen size={20} />} label="General Ledger" />
          <NavItem view="INVENTORY" icon={<Package size={20} />} label="Inventory Mgmt" />
          
          <div className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">
             {isSidebarOpen ? 'Intelligence' : '...'}
          </div>
          <NavItem view="AI_ADVISOR" icon={<Bot size={20} />} label="AI Comptroller" />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/50 border border-slate-700">
             <div className="h-8 w-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
                AR
             </div>
             {isSidebarOpen && (
                <div className="overflow-hidden">
                   <p className="text-white text-sm font-medium truncate">Mr. Adam Ramadhan</p>
                   <p className="text-slate-400 text-xs truncate">Chief Financial Officer</p>
                </div>
             )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg w-96 text-slate-500 focus-within:ring-2 focus-within:ring-emerald-500/20 focus-within:border-emerald-500 transition-all">
               <Search size={18} />
               <input 
                 type="text" 
                 placeholder="Search transactions, SKUs, or reports..." 
                 className="bg-transparent border-none outline-none text-sm w-full placeholder:text-slate-400"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-400 hover:text-slate-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <span className="text-sm font-medium text-slate-500">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto">
            {currentView === 'DASHBOARD' && metrics.length > 0 && (
              <Dashboard metrics={metrics} chartData={CHART_DATA} />
            )}
            {currentView === 'LEDGER' && (
              <GeneralLedger entries={filteredEntries} />
            )}
            {currentView === 'INVENTORY' && (
              <Inventory items={filteredInventory} onAddItem={handleAddInventory} />
            )}
            {currentView === 'AI_ADVISOR' && (
              <AIAssistant entries={entries} inventory={inventory} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;