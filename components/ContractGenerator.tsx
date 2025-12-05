import React, { useState } from 'react';
import { Client } from '../types';
import { generateLegalContract } from '../services/geminiService';
import { FileSignature, Download, Wand2, ShieldCheck, Printer, Copy } from 'lucide-react';

interface ContractGeneratorProps {
  clients: Client[];
}

const ContractGenerator: React.FC<ContractGeneratorProps> = ({ clients }) => {
  const [selectedClientId, setSelectedClientId] = useState('');
  const [contractType, setContractType] = useState('Non-Disclosure Agreement (NDA)');
  const [details, setDetails] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [generating, setGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!selectedClientId) {
      alert("Please select a client.");
      return;
    }
    const client = clients.find(c => c.id === selectedClientId);
    if (!client) return;

    setGenerating(true);
    const content = await generateLegalContract(contractType, client.name, details || 'Standard terms apply.');
    setGeneratedContent(content);
    setGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    alert("Contract text copied to clipboard!");
  };

  const handleDownload = () => {
    alert("Simulating PDF Download...\n\nIn a production environment, this would convert the Markdown to a PDF file.");
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 h-[calc(100vh-140px)] animate-fade-in">
      {/* Controls Section */}
      <div className="flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="p-2 bg-indigo-500/10 rounded-lg">
                    <FileSignature className="text-indigo-400" size={24} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">AI Contract Drafter</h2>
                    <p className="text-sm text-slate-400">Generate legal documents customized for your clients.</p>
                </div>
            </div>

            <div className="space-y-5">
                <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Select Client</label>
                    <select 
                        value={selectedClientId}
                        onChange={(e) => setSelectedClientId(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-white focus:border-indigo-500 outline-none transition-all"
                    >
                        <option value="">-- Choose Client --</option>
                        {clients.map(c => (
                            <option key={c.id} value={c.id}>{c.name} - {c.company}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Contract Type</label>
                    <select 
                        value={contractType}
                        onChange={(e) => setContractType(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-white focus:border-indigo-500 outline-none transition-all"
                    >
                        <option>Non-Disclosure Agreement (NDA)</option>
                        <option>Master Services Agreement (MSA)</option>
                        <option>Statement of Work (SOW)</option>
                        <option>Independent Contractor Agreement</option>
                        <option>Retainer Agreement</option>
                        <option>Web Development Contract</option>
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Specific Terms / Scope Details</label>
                    <textarea 
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl p-3 text-white h-40 focus:border-indigo-500 outline-none resize-none placeholder:text-slate-600"
                        placeholder="e.g. Project involves access to proprietary AI algorithms. Term is 2 years. Jurisdiction is California."
                    />
                </div>

                <button 
                    onClick={handleGenerate}
                    disabled={generating}
                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl text-white font-bold hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {generating ? (
                        <>
                            <span className="animate-spin">⟳</span> Drafting Legal Text...
                        </>
                    ) : (
                        <>
                            <Wand2 size={18} className="group-hover:rotate-12 transition-transform" /> Generate Contract
                        </>
                    )}
                </button>
            </div>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl border border-white/5 flex-1 flex flex-col justify-center items-center text-center opacity-80">
            <ShieldCheck size={48} className="text-emerald-500/50 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Legal Disclaimer</h3>
            <p className="text-sm text-slate-400 max-w-sm">
                These documents are generated by AI and should be reviewed by legal counsel before use. Spiritus Agency CRM is not a law firm.
            </p>
        </div>
      </div>

      {/* Preview Section */}
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col h-full relative">
        <div className="bg-slate-100 border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-10">
            <div className="flex items-center gap-2 text-slate-600">
                <FileSignature size={18} />
                <span className="font-semibold text-sm">Document Preview</span>
            </div>
            <div className="flex gap-2">
                <button onClick={handleCopy} className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors" title="Copy Text">
                    <Copy size={18} />
                </button>
                <button onClick={() => window.print()} className="p-2 hover:bg-slate-200 rounded-lg text-slate-600 transition-colors" title="Print">
                    <Printer size={18} />
                </button>
                <button onClick={handleDownload} className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800 transition-colors">
                    <Download size={14} /> Download PDF
                </button>
            </div>
        </div>

        <div className="flex-1 overflow-y-auto p-8 sm:p-12 bg-white">
            {generatedContent ? (
                <div className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-li:text-slate-700">
                    <div className="whitespace-pre-wrap">{generatedContent}</div>
                    
                    {/* Signature Block Placeholder */}
                    <div className="mt-16 pt-8 border-t border-slate-300 grid grid-cols-2 gap-12 not-prose">
                        <div>
                            <div className="h-12 border-b border-slate-400 mb-2"></div>
                            <p className="font-bold text-slate-900">Spiritus Agency</p>
                            <p className="text-xs text-slate-500 uppercase">Provider Signature</p>
                        </div>
                        <div>
                            <div className="h-12 border-b border-slate-400 mb-2"></div>
                            <p className="font-bold text-slate-900">{clients.find(c => c.id === selectedClientId)?.name || 'Client'}</p>
                            <p className="text-xs text-slate-500 uppercase">Client Signature</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="h-full flex flex-col items-center justify-center text-slate-300">
                    <FileSignature size={64} className="mb-4 opacity-20" />
                    <p className="text-xl font-bold text-slate-400">Ready to Draft</p>
                    <p className="text-sm">Select a client and contract type to begin.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ContractGenerator;
