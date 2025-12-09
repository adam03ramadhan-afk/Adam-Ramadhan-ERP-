import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Bot, User, Loader2 } from 'lucide-react';
import { chatWithERP, analyzeFinancialHealth } from '../services/geminiService';
import { JournalEntry, InventoryItem } from '../types';

interface AIAssistantProps {
  entries: JournalEntry[];
  inventory: InventoryItem[];
}

interface Message {
  role: 'user' | 'system' | 'assistant';
  content: string;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ entries, inventory }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Greetings. I am your AI Financial Comptroller. How may I assist you with your strategic planning today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    // Prepare context
    const context = `
      Current Cash: $254,000. 
      Active Inventory Items: ${inventory.length}.
      Recent Transaction Count: ${entries.length}.
      Latest Transaction: ${entries[0].description} ($${entries[0].amount}).
    `;

    const response = await chatWithERP(userMsg, context);
    
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsTyping(false);
  };

  const generateReport = async () => {
    setIsTyping(true);
    const analysis = await analyzeFinancialHealth(entries, inventory);
    setReport(analysis);
    setIsTyping(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-140px)]">
      {/* Chat Section */}
      <div className="flex flex-col bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-slate-900 p-4 flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Bot className="text-white" size={24} />
          </div>
          <div>
            <h3 className="text-white font-bold">Professor AI</h3>
            <p className="text-slate-400 text-xs">Strategic ERP Advisor</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" ref={scrollRef}>
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed shadow-sm ${
                m.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-br-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
              }`}>
                {m.content}
              </div>
            </div>
          ))}
          {isTyping && (
             <div className="flex justify-start">
               <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-slate-200 flex items-center gap-2">
                 <Loader2 className="animate-spin text-emerald-600" size={16} />
                 <span className="text-xs text-slate-500">Analyzing data...</span>
               </div>
             </div>
          )}
        </div>

        <div className="p-4 bg-white border-t border-slate-100">
          <div className="flex gap-2">
            <input 
              type="text" 
              className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
              placeholder="Ask for advice..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              className="bg-slate-900 text-white p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Analysis Panel */}
      <div className="flex flex-col gap-6">
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-4">Strategic Insight</h2>
            <p className="text-slate-300 mb-8 max-w-md">
              Generate a comprehensive audit of your current financial standing and inventory risks using our advanced GenAI model.
            </p>
            <button 
              onClick={generateReport}
              disabled={isTyping}
              className="flex items-center gap-2 bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-900/50"
            >
              {isTyping ? <Loader2 className="animate-spin" /> : <Sparkles />}
              Generate Executive Report
            </button>
          </div>
        </div>

        {report && (
          <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8 flex-1 overflow-y-auto animate-fade-in">
             <div className="prose prose-slate max-w-none">
                <h3 className="text-xl font-bold text-slate-800 border-b pb-4 mb-4 flex items-center gap-2">
                  <FileText className="text-emerald-600"/> Analysis Report
                </h3>
                <div className="whitespace-pre-wrap text-slate-600 leading-relaxed">
                  {report}
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

import { FileText } from 'lucide-react';

export default AIAssistant;