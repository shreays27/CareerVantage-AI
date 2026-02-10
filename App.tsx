
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { JobRole, AnalysisResult, AppView, MarketTrendsData, ScanHistoryItem } from './types';
import { DEFAULT_ROLES } from './constants';
import { extractTextFromPDF } from './services/pdfParser';
import { analyzeResumeWithAI, fetchMarketTrends } from './services/geminiService';
import { jsPDF } from 'jspdf';
import { 
  FileUp, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Briefcase, 
  BrainCircuit, 
  Loader2,
  FileText,
  Search,
  Compass,
  LayoutDashboard,
  BarChart3,
  Target,
  Users,
  Award,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  History,
  MapPin,
  Info,
  MousePointerClick,
  UploadCloud,
  Cpu,
  CircleDollarSign,
  Download,
  Mail,
  MessageCircle,
  X,
  Copy,
  Check,
  SendHorizontal,
  HandMetal,
  ShieldAlert,
  ShieldCheck as ShieldCheckIcon,
  Zap,
  LineChart,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Globe,
  Map as MapIcon,
  ChevronDown,
  FileDown,
  Youtube,
  ExternalLink,
  Percent,
  CheckCircle,
  Terminal,
  Database,
  Layers,
  Fingerprint,
  Zap as ZapIcon
} from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('analyze');
  const [selectedRole, setSelectedRole] = useState<JobRole>(JobRole.SOFTWARE_ENGINEER);
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [trends, setTrends] = useState<MarketTrendsData | null>(null);
  const [loadingTrends, setLoadingTrends] = useState(false);
  
  const [history, setHistory] = useState<ScanHistoryItem[]>(() => {
    const saved = localStorage.getItem('career_vantage_history');
    return saved ? JSON.parse(saved) : [];
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem('career_vantage_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    if (activeView === 'trends') {
      loadTrends();
    }
  }, [activeView, selectedRole]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowRoleDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const loadTrends = async () => {
    setLoadingTrends(true);
    const data = await fetchMarketTrends(selectedRole);
    setTrends(data);
    setLoadingTrends(false);
  };

  const filteredRoles = useMemo(() => {
    return DEFAULT_ROLES.filter(role => 
      role.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setError(null);
    }
  };

  const handleAnalysis = async () => {
    if (!file) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const text = await extractTextFromPDF(file);
      const aiResult = await analyzeResumeWithAI(text, selectedRole);
      
      const newHistoryItem: ScanHistoryItem = {
        id: Math.random().toString(36).substring(2, 9),
        date: new Date().toISOString(),
        role: selectedRole,
        score: aiResult.score,
        eligibilityScore: aiResult.eligibilityScore,
        fileName: file.name
      };
      
      setHistory(prev => [newHistoryItem, ...prev]);
      setResult(aiResult);
      setActiveView('analyze');
    } catch (err) {
      console.error(err);
      setError("Analysis protocol interrupted. Verify PDF compatibility.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const generatePDF = () => {
    if (!result) return;
    try {
      const doc = new jsPDF();
      let y = 0;
      const clean = (text: string) => text.replace(/₹/g, 'INR ').replace(/[\u20B9]/g, 'INR ');

      doc.setFillColor(15, 23, 42); 
      doc.rect(0, 0, 210, 50, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont("helvetica", "bold");
      doc.text("CAREERVANTAGE AI", 15, 22);
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("EXECUTIVE CAREER ARCHITECTURE & ATS DOSSIER", 15, 30);
      doc.text(`DATE: ${new Date().toLocaleDateString()}`, 195, 22, { align: 'right' });
      doc.text(`TARGET ROLE: ${selectedRole.toUpperCase()}`, 195, 28, { align: 'right' });
      doc.text(`MATRIX SCORE: ${result.score}%`, 195, 34, { align: 'right' });
      doc.text(`ELIGIBILITY: ${result.eligibilityScore}%`, 195, 40, { align: 'right' });
      y = 65;

      const addSection = (title: string, color: [number, number, number] = [79, 70, 229]) => {
        if (y > 240) { doc.addPage(); y = 20; }
        doc.setFillColor(...color);
        doc.rect(15, y - 5, 4, 7, 'F');
        doc.setTextColor(15, 23, 42);
        doc.setFontSize(14);
        doc.setFont("helvetica", "bold");
        doc.text(title.toUpperCase(), 24, y);
        y += 12;
      };

      const addBullet = (text: string, color: [number, number, number] = [100, 116, 139]) => {
        if (y > 270) { doc.addPage(); y = 20; }
        doc.setFillColor(...color);
        doc.circle(18, y - 1, 0.8, 'F');
        doc.setTextColor(51, 65, 85);
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        const splitText = doc.splitTextToSize(clean(text), 175);
        doc.text(splitText, 24, y);
        y += (splitText.length * 5) + 3;
      };

      addSection("Market Intelligence (2025 Forecast)");
      doc.setFontSize(10);
      doc.setFont("helvetica", "bold");
      doc.text("India Region Projection:", 15, y); y += 6;
      doc.setFont("helvetica", "normal");
      doc.text(`• Expected Compensation: ${clean(result.intelligence.expectedSalaryIndia)}`, 20, y); y += 5;
      doc.text(`• Market Demand: ${clean(result.intelligence.marketDemandIndia)}`, 20, y); y += 10;

      doc.setFont("helvetica", "bold");
      doc.text("International / Abroad Region Projection:", 15, y); y += 6;
      doc.setFont("helvetica", "normal");
      doc.text(`• Expected Compensation: ${clean(result.intelligence.expectedSalaryAbroad)}`, 20, y); y += 5;
      doc.text(`• Market Demand: ${clean(result.intelligence.marketDemandAbroad)}`, 20, y); y += 12;

      addSection("Professional Assets & Matched Skills", [16, 185, 129]);
      doc.setFont("helvetica", "bold");
      doc.text("Matched Industry Keywords:", 15, y); y += 6;
      doc.setFont("helvetica", "normal");
      const matchedSkillsText = result.matchedSkills.join(", ");
      const matchedSplit = doc.splitTextToSize(matchedSkillsText, 180);
      doc.text(matchedSplit, 15, y);
      y += (matchedSplit.length * 5) + 6;
      result.strengths.forEach(s => addBullet(s));
      y += 8;

      addSection("Critical Skill Gaps", [245, 158, 11]);
      result.missingSkills.forEach(s => addBullet(s));
      y += 8;

      addSection("12-Month Growth Roadmap & Learning Resources");
      result.intelligence.roadmap12Month.forEach((step, i) => {
        addBullet(`Phase ${i+1}: ${step.phase}`);
        if (step.youtubeLink) {
          if (y > 280) { doc.addPage(); y = 20; }
          doc.setTextColor(190, 18, 60); 
          doc.setFontSize(8);
          doc.setFont("helvetica", "bolditalic");
          doc.text(`  Resource: ${step.linkTitle} - ${step.youtubeLink}`, 24, y - 1);
          y += 6;
          doc.setTextColor(51, 65, 85);
          doc.setFontSize(10);
          doc.setFont("helvetica", "normal");
        }
      });
      y += 8;

      addSection("Predictive Interview Simulation");
      result.intelligence.interviewQuestions.forEach((q, i) => addBullet(`${i+1}. ${q}`));

      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184); 
      doc.text("© Shreyas G. All rights reserved.", 105, 290, { align: 'center' });
      doc.save(`CareerVantage_AI_Report_${selectedRole.replace(/\s+/g, '_')}.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("PDF serialization failed.");
    }
  };

  const renderDashboard = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-950 tracking-tight">Intelligence Console</h2>
          <p className="text-slate-500 font-medium">Monitoring ATS optimization velocity and historical growth.</p>
        </div>
        <div className="bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black tracking-widest uppercase flex items-center gap-2 shadow-lg shadow-indigo-100">
          <ZapIcon className="w-4 h-4 text-amber-400" /> System Live
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden transition-all hover:shadow-xl hover:border-indigo-50">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><BrainCircuit className="w-24 h-24 text-indigo-600" /></div>
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-2">Matrix Scans</p>
          <p className="text-5xl font-black text-slate-950">{history.length}</p>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden transition-all hover:shadow-xl hover:border-emerald-50">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><Target className="w-24 h-24 text-emerald-600" /></div>
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-2">Avg Matrix Score</p>
          <p className="text-5xl font-black text-slate-950">
            {history.length > 0 ? Math.round(history.reduce((a, b) => a + b.score, 0) / history.length) : "--"}%
          </p>
        </div>
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm relative group overflow-hidden transition-all hover:shadow-xl hover:border-amber-50">
          <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform"><CheckCircle className="w-24 h-24 text-amber-600" /></div>
          <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-2">Avg Eligibility</p>
          <p className="text-5xl font-black text-slate-950">
            {history.length > 0 ? Math.round(history.reduce((a, b) => a + (b.eligibilityScore || 0), 0) / history.length) : "--"}%
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-12 bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/40">
          <h3 className="text-2xl font-black text-slate-950 mb-10 flex items-center gap-4">
            <History className="text-indigo-600 w-8 h-8" /> Iterative Tracking System
          </h3>
          {history.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-100">
              <Cpu className="w-12 h-12 text-slate-200 mx-auto mb-4" />
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest">No matrix scans recorded.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item, idx) => (
                <div key={item.id} className="flex items-center justify-between p-6 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 rounded-3xl transition-all group relative">
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col gap-1 items-center">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm shadow-lg ${
                        item.score >= 80 ? 'bg-emerald-500 text-white' : 
                        item.score >= 50 ? 'bg-amber-500 text-white' : 'bg-rose-500 text-white'
                      }`}>
                        {item.score}%
                      </div>
                      <span className="text-[8px] font-black uppercase text-slate-400">ATS</span>
                    </div>
                    <div className="flex flex-col gap-1 items-center">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm shadow-lg ${
                        item.eligibilityScore >= 80 ? 'bg-indigo-600 text-white' : 
                        item.eligibilityScore >= 50 ? 'bg-violet-400 text-white' : 'bg-slate-400 text-white'
                      }`}>
                        {item.eligibilityScore}%
                      </div>
                      <span className="text-[8px] font-black uppercase text-slate-400">Elig.</span>
                    </div>
                    <div>
                      <p className="font-black text-slate-950 text-lg leading-tight">{item.role}</p>
                      <p className="text-slate-400 text-xs font-bold mt-1 flex items-center gap-2">
                        <FileText className="w-3 h-3" /> {item.fileName} • {new Date(item.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <button onClick={() => { setSelectedRole(item.role); setActiveView('trends'); }} className="p-3 bg-white rounded-xl shadow-sm hover:bg-indigo-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAnalysisResults = () => {
    if (!result) return null;
    return (
      <div className="space-y-12 animate-in slide-in-from-bottom-10 duration-700 pb-20 mt-12">
         {/* HEADER SECTION */}
         <div className="flex flex-col md:flex-row justify-between items-center gap-8 bg-white p-10 rounded-[3rem] shadow-xl shadow-indigo-100/20 border border-slate-50">
            <h2 className="text-4xl font-black text-slate-950 tracking-tight flex items-center gap-5">
               <div className="bg-indigo-600 p-4 rounded-[1.5rem] shadow-2xl shadow-indigo-200"><ShieldCheckIcon className="text-white w-8 h-8" /></div>
               Scan Intelligence
            </h2>
            <button onClick={generatePDF} className="w-full md:w-auto bg-slate-950 text-white px-10 py-6 rounded-[2rem] font-black text-[12px] uppercase tracking-[0.2em] flex items-center justify-center gap-4 hover:bg-indigo-600 transition-all shadow-2xl shadow-slate-900/20 group">
               <FileDown className="w-6 h-6 group-hover:scale-110 transition-transform" /> Download Full Summary Report
            </button>
         </div>

         {/* SCORE SUMMARY */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center text-center group hover:border-indigo-100 transition-all">
               <div className="mb-6 relative">
                  <div className="w-32 h-32 rounded-full border-[10px] border-slate-50 border-t-emerald-500 animate-[spin_3s_linear_infinite] group-hover:border-t-emerald-600"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-slate-950">{result.score}%</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">ATS Match</span>
                  </div>
               </div>
               <h3 className="text-xl font-black text-slate-950 mb-2">ATS Matrix Score</h3>
               <p className="text-slate-500 text-xs font-medium">Deterministic score of keyword density, layout compliance, and parsability.</p>
            </div>
            <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col items-center text-center group hover:border-indigo-100 transition-all">
               <div className="mb-6 relative">
                  <div className="w-32 h-32 rounded-full border-[10px] border-slate-50 border-t-indigo-600 animate-[spin_4s_linear_infinite] group-hover:border-t-indigo-700"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-slate-950">{result.eligibilityScore}%</span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Eligibility</span>
                  </div>
               </div>
               <h3 className="text-xl font-black text-slate-950 mb-2">Role Eligibility Quotient</h3>
               <p className="text-slate-500 text-xs font-medium">Percentage likelihood of being a qualified fit based on skill depth and tenure.</p>
            </div>
         </div>

         {/* MARKET INTELLIGENCE SECTION */}
         <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-indigo-50 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-1000"><CircleDollarSign className="w-48 h-48 text-indigo-600" /></div>
            <h3 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em] mb-10">Market Intelligence (2025 Forecast)</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10">
               <div className="space-y-6">
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all hover:bg-white hover:border-emerald-100 hover:shadow-xl group/card">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-emerald-500 p-2.5 rounded-xl shadow-lg shadow-emerald-100"><MapPin className="text-white w-5 h-5" /></div>
                        <h4 className="text-lg font-black text-slate-950">India Region Projection</h4>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Compensation</p>
                            <p className="text-2xl font-black text-slate-950">{result.intelligence.expectedSalaryIndia}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Demand</p>
                            <p className="text-lg font-bold text-emerald-600">{result.intelligence.marketDemandIndia}</p>
                        </div>
                    </div>
                  </div>
               </div>

               <div className="space-y-6">
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 transition-all hover:bg-white hover:border-indigo-100 hover:shadow-xl group/card">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-100"><Globe className="text-white w-5 h-5" /></div>
                        <h4 className="text-lg font-black text-slate-950">Abroad Region Projection</h4>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected Compensation</p>
                            <p className="text-2xl font-black text-slate-950">{result.intelligence.expectedSalaryAbroad}</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Demand</p>
                            <p className="text-lg font-bold text-indigo-600">{result.intelligence.marketDemandAbroad}</p>
                        </div>
                    </div>
                  </div>
               </div>
            </div>
         </div>

         {/* SKILLS & ASSETS MATRIX */}
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
                <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl">
                    <h3 className="text-2xl font-black text-slate-950 mb-8 flex items-center gap-4">
                        <Terminal className="text-indigo-600 w-7 h-7" /> Professional Assets & Matched Skills
                    </h3>
                    
                    <div className="mb-10">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Matched Industry Keywords</h4>
                        <div className="flex flex-wrap gap-2">
                            {result.matchedSkills.length > 0 ? result.matchedSkills.map(skill => (
                                <span key={skill} className="px-5 py-2.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-black uppercase tracking-wider border border-emerald-100 flex items-center gap-2">
                                    <CheckCircle className="w-3.5 h-3.5" /> {skill}
                                </span>
                            )) : (
                                <p className="text-slate-400 text-xs font-bold italic">No industry-specific keywords detected.</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Strategic Strengths</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {result.strengths.map((s, i) => (
                                <div key={i} className="p-5 bg-slate-50/50 rounded-2xl border border-slate-100 flex gap-4 items-start">
                                    <div className="bg-white p-2 rounded-lg shadow-sm shrink-0"><CheckCircle2 className="w-4 h-4 text-emerald-500" /></div>
                                    <p className="text-sm font-bold text-slate-700 leading-tight">{s}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="bg-white p-12 rounded-[3.5rem] border border-rose-50 shadow-xl">
                    <h3 className="text-2xl font-black text-slate-950 mb-8 flex items-center gap-4">
                        <Fingerprint className="text-rose-600 w-7 h-7" /> Critical Skill Gaps
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {result.missingSkills.length > 0 ? result.missingSkills.map(skill => (
                            <span key={skill} className="px-5 py-2.5 bg-rose-50 text-rose-700 rounded-full text-xs font-black uppercase tracking-wider border border-rose-100 flex items-center gap-2">
                                <AlertCircle className="w-3.5 h-3.5" /> {skill}
                            </span>
                        )) : (
                            <p className="text-emerald-600 text-xs font-black uppercase tracking-widest">0 critical gaps detected. Exceptional matching.</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="lg:col-span-4 bg-slate-950 text-white p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden flex flex-col">
                <div className="absolute top-0 right-0 p-8 opacity-10"><Cpu className="w-32 h-32" /></div>
                <h3 className="text-xl font-black mb-8 relative z-10 flex items-center gap-3">
                    <Layers className="text-indigo-400 w-6 h-6" /> ATS Compliance Audit
                </h3>
                <div className="space-y-8 relative z-10">
                    {result.atsMetrics.map((metric, i) => (
                        <div key={i} className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{metric.category}</span>
                                <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                                    metric.status === 'Pass' ? 'bg-emerald-500/20 text-emerald-400' : 
                                    metric.status === 'Warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'
                                }`}>{metric.status}</span>
                            </div>
                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                <div className={`h-full rounded-full transition-all duration-1000 ${
                                    metric.score >= 80 ? 'bg-emerald-500' : 
                                    metric.score >= 50 ? 'bg-amber-500' : 'bg-rose-500'
                                }`} style={{ width: `${metric.score}%` }}></div>
                            </div>
                            <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">{metric.details}</p>
                        </div>
                    ))}
                </div>
            </div>
         </div>

         {/* BLUEPRINT & INTERVIEW SIMULATION */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            <div className="bg-slate-950 text-white p-12 rounded-[3.5rem] shadow-2xl relative overflow-hidden flex flex-col justify-start min-h-[520px]">
               <h3 className="text-3xl font-black mb-10 flex items-center gap-5 relative z-10 shrink-0">
                 <div className="bg-white/10 p-3 rounded-2xl"><Cpu className="w-8 h-8 text-indigo-400" /></div> Interview Simulation
               </h3>
               <div className="space-y-6 relative z-10 flex-grow">
                  {result.intelligence.interviewQuestions.map((q, i) => (
                    <div key={i} className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5 backdrop-blur-md text-lg font-bold text-slate-200 leading-relaxed border-l-4 border-l-indigo-500 transition-all hover:bg-white/10">
                      {q}
                    </div>
                  ))}
               </div>
            </div>
            <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl shadow-indigo-100/30 flex flex-col justify-start min-h-[520px]">
               <h3 className="text-3xl font-black text-slate-950 mb-10 flex items-center gap-5 shrink-0">
                 <div className="bg-indigo-50 p-3 rounded-2xl"><Sparkles className="w-8 h-8 text-indigo-600" /></div> 12-Month Growth Roadmap
               </h3>
               <div className="space-y-10 flex-grow py-4">
                  {result.intelligence.roadmap12Month.map((step, i) => (
                    <div key={i} className="flex flex-col gap-4 group/step">
                      <div className="flex gap-8 items-start">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center font-black text-2xl text-indigo-600 shrink-0 shadow-sm group-hover/step:bg-indigo-600 group-hover/step:text-white transition-all duration-300">
                          {i+1}
                        </div>
                        <div className="flex flex-col gap-3">
                          <p className="font-black text-slate-800 text-xl leading-relaxed mt-2">
                            {step.phase}
                          </p>
                          {step.youtubeLink && (
                            <a 
                              href={step.youtubeLink} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="w-fit flex items-center gap-2.5 px-5 py-2.5 bg-rose-50 border border-rose-100 rounded-xl text-rose-600 text-[11px] font-black uppercase tracking-wider hover:bg-rose-600 hover:text-white transition-all group/link shadow-sm"
                            >
                              <Youtube className="w-4 h-4" />
                              {step.linkTitle}
                              <ExternalLink className="w-3 h-3 opacity-50" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* OPTIMIZATION PROTOCOL SECTION */}
         <div className="bg-white p-12 rounded-[3.5rem] border border-indigo-50 shadow-xl">
            <h3 className="text-2xl font-black text-slate-950 mb-10 flex items-center gap-4">
                <CheckCircle2 className="w-7 h-7 text-emerald-500" /> Resume Optimization Protocol
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {result.improvements.map((imp, i) => (
                    <div key={i} className="flex gap-6 p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 items-start hover:bg-white hover:shadow-xl hover:border-indigo-100 transition-all group/opt">
                        <div className="bg-white w-12 h-12 rounded-2xl shadow-sm flex items-center justify-center text-indigo-600 group-hover/opt:bg-indigo-600 group-hover/opt:text-white transition-all"><ArrowRight className="w-5 h-5" /></div>
                        <p className="text-slate-700 font-bold text-sm leading-relaxed">{imp}</p>
                    </div>
                ))}
            </div>
         </div>
      </div>
    );
  };

  const renderTrends = () => (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-xl shadow-slate-200/30">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-3xl font-black text-slate-950 flex items-center gap-4">
            <div className="bg-indigo-100 p-4 rounded-3xl"><BarChart3 className="text-indigo-600 w-8 h-8" /></div>
            Market Vector: {selectedRole}
          </h2>
          <div className="bg-slate-950 text-white px-6 py-3 rounded-2xl text-[10px] font-black tracking-widest uppercase shadow-lg shadow-slate-200">Global Sector Heatmap</div>
        </div>
        {loadingTrends ? (
          <div className="flex flex-col items-center justify-center py-32 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
            <Loader2 className="w-16 h-16 text-indigo-600 animate-spin mb-8" />
            <p className="text-slate-400 font-black uppercase tracking-[0.3em] text-xs">Aggregating Global Signals...</p>
          </div>
        ) : trends ? (
          <div className="space-y-12">
            <div className="bg-indigo-50/50 p-12 rounded-[3rem] border border-indigo-100 relative overflow-hidden">
               <h4 className="text-indigo-900 font-black uppercase text-xs tracking-[0.3em] mb-6 flex items-center gap-2">
                 <ShieldCheck className="w-4 h-4" /> Professional Intelligence Report
               </h4>
               <p className="text-slate-800 leading-relaxed text-xl font-medium whitespace-pre-wrap">{trends.overview}</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="p-12 bg-white rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col gap-8 hover:shadow-2xl transition-all group">
                <div className="flex justify-between items-start">
                  <div className="bg-indigo-600 p-5 rounded-3xl shadow-lg shadow-indigo-100"><Users className="text-white w-8 h-8" /></div>
                  <div className="text-right">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saturation Matrix</span>
                    <div className="text-4xl font-black text-indigo-600">{trends.saturation.index}%</div>
                  </div>
                </div>
                <div>
                  <h5 className="font-black text-slate-950 text-2xl tracking-tight mb-4">Talent Density: {trends.saturation.level}</h5>
                  <p className="text-slate-500 font-medium leading-relaxed">{trends.saturation.description}</p>
                </div>
              </div>
              <div className="p-12 bg-white rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col gap-8 hover:shadow-2xl transition-all group">
                <div className="bg-emerald-600 p-5 rounded-3xl shadow-lg shadow-emerald-100 w-fit"><Target className="text-white w-8 h-8" /></div>
                <div>
                  <h5 className="font-black text-slate-950 text-2xl tracking-tight mb-8">Priority Skill Vectors</h5>
                  <div className="space-y-4">
                    {trends.prioritySkills.map((skill, i) => (
                      <div key={i} className="flex justify-between items-center p-5 bg-slate-50 rounded-2xl border border-slate-100 transition-all hover:bg-white hover:shadow-md">
                        <span className="font-bold text-slate-800">{skill.name}</span>
                        <span className="px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest bg-indigo-100 text-indigo-600">{skill.impact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-32 bg-slate-50 rounded-[3rem]">
             <AlertCircle className="w-16 h-16 text-slate-200 mx-auto mb-6" />
             <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Select a target role to view vector intelligence.</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative text-slate-950 bg-[#fafbff]">
      <style>{`
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
        .animate-bounce-subtle { animation: bounce-subtle 2s infinite ease-in-out; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>
      
      <header className="bg-white/80 backdrop-blur-2xl border-b border-indigo-50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setActiveView('analyze')}>
            <div className="bg-slate-950 p-2.5 rounded-xl shadow-xl shadow-slate-200 transition-transform hover:scale-110">
              <Compass className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-950 leading-none tracking-tighter">CareerVantage <span className="text-indigo-600">AI</span></h1>
              <p className="text-[9px] text-slate-400 font-black uppercase tracking-[0.4em] mt-1.5">Iterative Tracking Live</p>
            </div>
          </div>
          <nav className="hidden lg:flex items-center gap-8">
            <button onClick={() => setActiveView('analyze')} className={`flex items-center gap-2 text-[10px] uppercase font-black tracking-widest transition-all ${activeView === 'analyze' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-950'}`}><Cpu className="w-4 h-4" /> Analyze</button>
            <button onClick={() => setActiveView('dashboard')} className={`flex items-center gap-2 text-[10px] uppercase font-black tracking-widest transition-all ${activeView === 'dashboard' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-950'}`}><LayoutDashboard className="w-4 h-4" /> Dashboard</button>
            <button onClick={() => setActiveView('trends')} className={`flex items-center gap-2 text-[10px] uppercase font-black tracking-widest transition-all ${activeView === 'trends' ? 'text-indigo-600' : 'text-slate-400 hover:text-slate-950'}`}><BarChart3 className="w-4 h-4" /> Market Vector</button>
            <div className="h-6 w-px bg-slate-100"></div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-[9px] font-black uppercase tracking-widest border border-emerald-100">
              <ShieldCheckIcon className="w-3.5 h-3.5" /> Professional Access
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeView === 'dashboard' && renderDashboard()}
        {activeView === 'trends' && renderTrends()}
        
        {activeView === 'analyze' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100/20 border border-slate-50 relative flex flex-col justify-start transition-all hover:border-indigo-100">
                <div className="relative mb-2 h-full flex flex-col" ref={dropdownRef}>
                  <h2 className="text-lg font-black text-slate-950 mb-6 flex items-center gap-2.5"><Briefcase className="w-5 h-5 text-indigo-600" /> Select the role</h2>
                  <div className="relative mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
                    <input 
                      type="text" 
                      placeholder="Search roles..." 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-2xl text-xs font-bold outline-none focus:ring-4 focus:ring-indigo-100/50 focus:border-indigo-200 transition-all shadow-sm"
                      value={searchTerm} 
                      onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setShowRoleDropdown(true);
                      }} 
                      onFocus={() => setShowRoleDropdown(true)}
                    />
                  </div>
                  <div 
                    onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                    className="group w-full bg-slate-950 text-white rounded-2xl p-5 flex items-center justify-between cursor-pointer transition-all hover:bg-indigo-950 shadow-xl shadow-slate-900/20 active:scale-[0.98]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center"><Target className="w-4 h-4 text-indigo-400" /></div>
                      <span className="text-sm font-black tracking-tight">{selectedRole}</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${showRoleDropdown ? 'rotate-180' : ''}`} />
                  </div>
                  {showRoleDropdown && (
                    <div className="absolute top-[calc(100%+12px)] left-0 w-full bg-white border border-slate-100 rounded-[2rem] shadow-[0_20px_40px_-10px_rgba(79,70,229,0.15)] z-[60] overflow-hidden animate-in fade-in slide-in-from-top-3 duration-200 max-h-[300px] flex flex-col">
                      <div className="p-4 bg-slate-50 border-b border-slate-100">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest pl-3">Matched Global Roles</span>
                      </div>
                      <div className="overflow-y-auto scrollbar-hide py-1">
                        {filteredRoles.length > 0 ? (
                          filteredRoles.map(role => (
                            <div 
                              key={role} 
                              onClick={() => {
                                setSelectedRole(role as JobRole);
                                setShowRoleDropdown(false);
                                setSearchTerm("");
                              }}
                              className={`px-8 py-4 text-xs font-bold cursor-pointer transition-all flex items-center justify-between group ${selectedRole === role ? 'bg-indigo-50 text-indigo-700' : 'hover:bg-slate-50 text-slate-700'}`}
                            >
                              <span>{role}</span>
                              {selectedRole === role && <Check className="w-4 h-4 text-indigo-600" />}
                            </div>
                          ))
                        ) : (
                          <div className="px-6 py-8 text-center">
                            <AlertCircle className="w-8 h-8 text-slate-200 mx-auto mb-3" />
                            <p className="text-slate-400 font-bold text-[10px]">No protocol matches.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100/30 border border-slate-50 relative flex flex-col justify-start transition-all hover:border-indigo-100">
                {!file && <div className="absolute inset-0 pointer-events-none border-4 border-indigo-400/10 rounded-[2.5rem] animate-pulse"></div>}
                <div className="relative">
                  <h2 className="text-lg font-black text-slate-950 mb-6 flex items-center gap-2.5"><FileUp className="w-5 h-5 text-indigo-600" /> Matrix Dossier</h2>
                  <div onClick={() => fileInputRef.current?.click()} className={`group relative border-2 border-dashed rounded-[2rem] p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${file ? 'border-emerald-300 bg-emerald-50/20' : 'border-indigo-200 hover:bg-indigo-50/20 hover:border-indigo-400 ring-4 ring-indigo-400/5'}`}>
                    <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                    <div className={`${file ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-50 text-indigo-600'} p-4 rounded-2xl mb-4 transition-transform group-hover:scale-105 shadow-md`}><FileText className="w-8 h-8" /></div>
                    <p className={`text-sm font-black ${file ? 'text-emerald-950' : 'text-slate-950'} truncate max-w-full px-4`}>{file ? file.name : "Resume PDF Source"}</p>
                    <p className="text-[10px] text-slate-400 mt-1.5 font-black uppercase tracking-widest">Global ATS Format</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full">
              <button onClick={handleAnalysis} disabled={!file || isAnalyzing} className="w-full bg-slate-950 text-white py-5 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.3em] flex items-center justify-center gap-3.5 disabled:opacity-30 transition-all hover:bg-indigo-600 active:scale-[0.99] shadow-xl shadow-slate-900/30">
                {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <BrainCircuit className="w-5 h-5" />}
                {isAnalyzing ? "Executing Matrix Analysis..." : "Calibrate Profile"}
              </button>
            </div>

            <div className="w-full">
              {isAnalyzing ? (
                <div className="bg-white rounded-[3rem] p-16 flex flex-col items-center justify-center min-h-[500px] border border-slate-50 shadow-sm text-center">
                  <div className="relative mb-12">
                    <div className="w-32 h-32 rounded-[2.5rem] border-[12px] border-slate-50 border-t-indigo-600 animate-spin"></div>
                    <Compass className="absolute inset-0 m-auto w-10 h-10 text-indigo-600 animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-950 tracking-tight">Syncing Intelligence Dossier</h3>
                  <p className="text-slate-400 mt-3 font-black uppercase tracking-[0.4em] text-[9px]">© Shreyas G. All rights reserved.</p>
                </div>
              ) : result ? renderAnalysisResults() : (
                <div className="bg-white rounded-[3rem] p-16 border border-indigo-50 shadow-2xl shadow-indigo-100/10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mb-10 rotate-6 shadow-lg shadow-indigo-100/50 transition-transform hover:rotate-0"><TrendingUp className="w-12 h-12 text-indigo-600" /></div>
                  <h3 className="text-4xl font-black text-slate-950 mb-6 tracking-tighter">Accelerate Your Trajectory</h3>
                  <p className="text-slate-500 text-lg font-medium max-w-xl leading-relaxed mb-12">Unlock deep professional intelligence. Our ATS matrix tracks every iterative improvement with rigorous mathematical scoring.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
                    <div className="p-8 rounded-[2rem] border border-slate-100 flex flex-col items-center bg-slate-50/30 transition-all hover:bg-white hover:shadow-lg hover:-translate-y-1 group/feat">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover/feat:bg-indigo-600 group-hover/feat:text-white transition-all"><MousePointerClick className="w-7 h-7 text-indigo-600 group-hover/feat:text-white" /></div>
                      <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Track Target</h4>
                      <p className="text-xs font-black text-slate-950">Define Target Role</p>
                    </div>
                    <div onClick={() => fileInputRef.current?.click()} className="p-8 rounded-[2rem] border border-slate-100 flex flex-col items-center bg-slate-50/30 cursor-pointer hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all group/feat">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-emerald-600 group-hover/feat:bg-emerald-600 group-hover/feat:text-white transition-all"><UploadCloud className="w-7 h-7 group-hover/feat:text-white" /></div>
                      <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Dossier Source</h4>
                      <p className="text-xs font-black text-slate-950">Upload PDF Matrix</p>
                    </div>
                    <div onClick={() => file ? handleAnalysis() : fileInputRef.current?.click()} className="p-8 rounded-[2rem] border border-slate-100 flex flex-col items-center bg-slate-50/30 cursor-pointer hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all group/feat">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-violet-600 group-hover/feat:bg-violet-600 group-hover/feat:text-white transition-all"><Cpu className="w-7 h-7 group-hover/feat:text-white" /></div>
                      <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Matrix Synthesis</h4>
                      <p className="text-xs font-black text-slate-950">Full Intelligence Export</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      <footer className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-100 mt-16">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
           <div className="text-center lg:text-left">
              <div className="flex items-center gap-3 mb-3 justify-center lg:justify-start">
                 <div className="bg-slate-950 p-2 rounded-lg text-white shadow-lg shadow-slate-200"><Compass className="w-4 h-4" /></div>
                 <span className="text-lg font-black text-slate-950 tracking-tighter">CareerVantage <span className="text-indigo-600">AI</span></span>
              </div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">© Shreyas G. All rights reserved.</p>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
