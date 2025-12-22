
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FileEdit, 
  FolderKanban, 
  CreditCard, 
  BookOpen, 
  Menu,
  X,
  Zap,
  Search,
  Bell,
  Users,
  Settings as SettingsIcon,
  ClipboardCheck,
  FileSignature
} from 'lucide-react';

import Dashboard from './components/Dashboard';
import ProjectManager from './components/ProjectManager';
import QuoteBuilder from './components/QuoteBuilder';
import Billing from './components/Billing';
import SopLibrary from './components/SopLibrary';
import ClientManager from './components/ClientManager';
import Settings from './components/Settings';
import Onboarding from './components/Onboarding';
import ContractGenerator from './components/ContractGenerator';

import { Project, ProjectStatus, HostingPackage, PaymentStatus, SOP, Client, SystemUser, ReleaseNote, OnboardingWorkflow, Invoice, Contract } from './types';

// --- MOCK DATA ---
const INITIAL_PROJECTS: Project[] = [
  { id: '1', clientId: 'c1', name: 'NeuroFin AI', type: 'AI Solution', status: ProjectStatus.IN_PROGRESS, startDate: '2023-10-01', endDate: '2023-12-15', budget: 15000, progress: 65 },
  { id: '2', clientId: 'c2', name: 'EcoMarket Web', type: 'Web App', status: ProjectStatus.PLANNING, startDate: '2023-11-01', endDate: '2024-01-30', budget: 8500, progress: 10 },
  { id: '3', clientId: 'c3', name: 'HealthFlow OCR', type: 'AI Solution', status: ProjectStatus.COMPLETED, startDate: '2023-08-01', endDate: '2023-09-30', budget: 12000, progress: 100 },
  { id: '4', clientId: 'c1', name: 'NeuroFin Landing', type: 'Web App', status: ProjectStatus.REVIEW, startDate: '2023-11-10', endDate: '2023-11-25', budget: 3000, progress: 90 },
];

const INITIAL_HOSTING: HostingPackage[] = [
  { id: 'h1', clientId: 'c3', appName: 'HealthFlow OCR', monthlyCost: 150, lastPaymentDate: '2023-10-01', nextPaymentDate: '2023-11-01', status: PaymentStatus.PAID },
  { id: 'h2', clientId: 'c2', appName: 'EcoMarket Dev', monthlyCost: 49, lastPaymentDate: '2023-09-15', nextPaymentDate: '2023-10-15', status: PaymentStatus.OVERDUE },
];

const INITIAL_INVOICES: Invoice[] = [
  { id: 'inv1', invoiceNumber: 'INV-2023-001', clientId: 'c1', clientName: 'NeuroFin Systems', amount: 5000, status: 'Paid', issueDate: '2023-10-01', dueDate: '2023-10-15' },
  { id: 'inv2', invoiceNumber: 'INV-2023-002', clientId: 'c2', clientName: 'EcoMarket', amount: 2500, status: 'Overdue', issueDate: '2023-11-01', dueDate: '2023-11-15' },
  { id: 'inv3', invoiceNumber: 'INV-2023-003', clientId: 'c1', clientName: 'NeuroFin Systems', amount: 12000, status: 'Pending', issueDate: '2023-11-20', dueDate: '2023-12-05' },
  { id: 'inv4', invoiceNumber: 'INV-2023-004', clientId: 'c3', clientName: 'HealthFlow', amount: 450, status: 'Paid', issueDate: '2023-11-05', dueDate: '2023-11-19' },
];

const INITIAL_SOPS: SOP[] = [
  { id: 's1', title: 'Client Onboarding', category: 'General', content: '1. Send Welcome Email\n2. Create Slack Channel\n3. Setup Repository', lastUpdated: '2023-09-01' },
  { id: 's2', title: 'Code Review Standards', category: 'Dev', content: '1. Lint check\n2. Type safety\n3. No console logs', lastUpdated: '2023-10-12' },
];

const INITIAL_CLIENTS: Client[] = [
  { id: 'c1', name: 'Sarah Connor', company: 'NeuroFin Systems', email: 'sarah@neurofin.ai', status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 'c2', name: 'John Doe', company: 'EcoMarket', email: 'john@ecomarket.io', status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
  { id: 'c3', name: 'Dr. Emily Chen', company: 'HealthFlow', email: 'contact@healthflow.med', status: 'Active', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily' },
];

const INITIAL_USERS: SystemUser[] = [
  { id: 'u1', name: 'Alex Morgan', email: 'alex@spiritus.agency', role: 'Admin', lastLogin: 'Just now', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 'u2', name: 'Jamie Tech', email: 'jamie@spiritus.agency', role: 'Manager', lastLogin: '2 hours ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jamie' },
  { id: 'u3', name: 'Sam Design', email: 'sam@spiritus.agency', role: 'Viewer', lastLogin: '1 day ago', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam' },
];

const INITIAL_CONTRACTS: Contract[] = [
  { id: 'ct1', clientId: 'c1', clientName: 'Sarah Connor', type: 'Non-Disclosure Agreement (NDA)', content: '## NDA\nThis is a sample NDA...', status: 'Active', createdAt: '2023-11-20' }
];

const INITIAL_ONBOARDINGS: OnboardingWorkflow[] = [
    {
        id: 'ob1',
        clientId: 'c2',
        clientName: 'EcoMarket',
        templateName: 'Web Development',
        status: 'Active',
        startDate: '2023-11-01',
        tasks: [
            { id: 't1', label: 'Sign Service Agreement', completed: true },
            { id: 't2', label: 'Receive 50% Deposit', completed: true },
            { id: 't3', label: 'Collect Brand Assets', completed: false },
            { id: 't4', label: 'Setup Jira Board', completed: false },
            { id: 't5', label: 'Kickoff Meeting', completed: false },
        ]
    }
];

const RELEASE_NOTES: ReleaseNote[] = [
  { 
    version: 'v2.4.0', 
    date: '2023-11-25', 
    title: 'Agreement Vault', 
    changes: [
        'Ability to save generated contracts to the CRM.',
        'Agreement history and storage module.',
        'Persist drafted legal documents across sessions.'
    ] 
  },
  { 
    version: 'v2.3.0', 
    date: '2023-11-20', 
    title: 'Invoicing Platform', 
    changes: [
        'Added dedicated Invoicing module.',
        'Separated Recurring Hosting from standard Invoices.',
        'Added invoice status tracking (Paid/Pending/Overdue).'
    ] 
  },
  { 
    version: 'v2.2.0', 
    date: '2023-11-12', 
    title: 'Onboarding Module', 
    changes: [
        'Added dedicated Client Onboarding workflow tracker.',
        'Integrated Gemini AI for custom checklist generation.',
        'Visual progress tracking for new client setups.'
    ] 
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [hostingPackages] = useState<HostingPackage[]>(INITIAL_HOSTING);
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [sops, setSops] = useState<SOP[]>(INITIAL_SOPS);
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [users, setUsers] = useState<SystemUser[]>(INITIAL_USERS);
  const [contracts, setContracts] = useState<Contract[]>(INITIAL_CONTRACTS);
  const [onboardings, setOnboardings] = useState<OnboardingWorkflow[]>(INITIAL_ONBOARDINGS);

  const handleExportData = () => {
    const data = {
        users,
        clients,
        projects,
        sops,
        hostingPackages,
        invoices,
        contracts,
        onboardings,
        timestamp: new Date().toISOString()
    };
    const jsonString = `data:text/json;chatset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `spiritus_backup_${Date.now()}.json`;
    link.click();
  };

  const NavButton = ({ id, label, icon: Icon }: { id: string; label: string; icon: any }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`relative w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-all duration-200 group ${
        activeTab === id 
        ? 'text-white' 
        : 'text-slate-400 hover:text-white'
      }`}
    >
      {/* Active Indicator / Background Glow */}
      {activeTab === id && (
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-transparent border-l-4 border-indigo-500" />
      )}
      
      <div className={`relative z-10 p-1 rounded-md transition-colors ${activeTab === id ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
        <Icon size={20} />
      </div>
      
      {sidebarOpen && <span className="relative z-10">{label}</span>}
    </button>
  );

  return (
    <div className="flex min-h-screen text-slate-200 font-sans selection:bg-indigo-500/30 overflow-hidden">
      
      {/* Sidebar */}
      <aside 
        className={`${sidebarOpen ? 'w-72' : 'w-20'} glass-panel border-r-0 border-r-white/5 transition-all duration-300 flex flex-col fixed h-full z-20 shadow-2xl`}
      >
        <div className="h-20 flex items-center gap-3 px-6 border-b border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
             <Zap className="text-white w-6 h-6" fill="currentColor" />
          </div>
          {sidebarOpen && (
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white leading-none">Spiritus</span>
              <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-semibold mt-1">Agency CRM</span>
            </div>
          )}
        </div>

        <div className="px-4 py-6">
            <div className={`text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-4 ${!sidebarOpen && 'text-center'}`}>
                {sidebarOpen ? 'Main Menu' : 'Menu'}
            </div>
            <nav className="space-y-1">
                <NavButton id="dashboard" label="Dashboard" icon={LayoutDashboard} />
                <NavButton id="clients" label="Clients" icon={Users} />
                <NavButton id="onboarding" label="Onboarding" icon={ClipboardCheck} />
                <NavButton id="projects" label="Projects" icon={FolderKanban} />
                <NavButton id="quotes" label="Quotes & Proposals" icon={FileEdit} />
                <NavButton id="contracts" label="Legal Contracts" icon={FileSignature} />
                <NavButton id="billing" label="Invoices & Billing" icon={CreditCard} />
                <NavButton id="sops" label="SOP Library" icon={BookOpen} />
                <div className="my-2 h-[1px] bg-white/5 mx-2"></div>
                <NavButton id="settings" label="Settings" icon={SettingsIcon} />
            </nav>
        </div>

        <div className="mt-auto p-4 border-t border-white/5">
            <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="w-full flex justify-center items-center p-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
                {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-72' : 'ml-20'} relative`}>
        {/* Top Header */}
        <header className="h-20 glass-panel border-b border-white/5 sticky top-0 z-10 flex items-center justify-between px-8 backdrop-blur-md">
            <div className="flex items-center gap-4">
               <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 capitalize">
                    {activeTab === 'billing' ? 'Invoices & Billing' : activeTab.replace('-', ' ')}
               </h1>
            </div>
            
            <div className="flex items-center gap-6">
                <div className="relative group hidden md:block">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={18} />
                     <input 
                        type="text" 
                        placeholder="Search..." 
                        className="bg-slate-900/50 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 w-64 transition-all"
                     />
                </div>
                
                <button className="relative text-slate-400 hover:text-white transition-colors">
                    <Bell size={20} />
                    <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full shadow-lg shadow-red-500/50"></span>
                </button>

                <div className="h-8 w-[1px] bg-white/10 mx-2"></div>

                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <div className="text-sm font-semibold text-white">Alex Morgan</div>
                        <div className="text-xs text-indigo-400">Director</div>
                    </div>
                    <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-indigo-500 to-violet-500">
                        <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Avatar" className="w-full h-full" />
                        </div>
                    </div>
                </div>
            </div>
        </header>

        {/* Content Area */}
        <div className="p-8 max-w-7xl mx-auto space-y-8 pb-20">
            {activeTab === 'dashboard' && <Dashboard projects={projects} hostingPackages={hostingPackages} />}
            {activeTab === 'clients' && <ClientManager clients={clients} setClients={setClients} />}
            {activeTab === 'onboarding' && <Onboarding workflows={onboardings} setWorkflows={setOnboardings} clients={clients} />}
            {activeTab === 'projects' && <ProjectManager projects={projects} setProjects={setProjects} clients={clients} />}
            {activeTab === 'quotes' && <QuoteBuilder clients={clients} />}
            {activeTab === 'contracts' && <ContractGenerator clients={clients} contracts={contracts} setContracts={setContracts} />}
            {activeTab === 'billing' && <Billing packages={hostingPackages} invoices={invoices} setInvoices={setInvoices} clients={clients} />}
            {activeTab === 'sops' && <SopLibrary sops={sops} setSops={setSops} />}
            {activeTab === 'settings' && (
                <Settings 
                    users={users} 
                    setUsers={setUsers} 
                    releaseNotes={RELEASE_NOTES} 
                    exportData={handleExportData}
                />
            )}
        </div>
      </main>
    </div>
  );
}

export default App;
