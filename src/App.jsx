import React, { useState, useRef } from 'react';
import { 
  Cpu, 
  Send, 
  Zap, 
  Shield, 
  Sparkles, 
  RefreshCw, 
  CheckCircle2, 
  Trophy,
  Activity,
  UserCheck,
  Brain,
  MessageSquare,
  AlertTriangle,
  Download,
  FileUp,
  Check,
  FileText,
  Share2
} from 'lucide-react';

/**
 * MARIPOSA FEEDBACK TERMINAL // NODE: AUDIT_SYNC_V05
 * UPDATED: MAR-10-2026 // ROBUST_PARSING_&_FILE_UPLOAD
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 * SECURITY: Secured via Garnet Bridge // Protocol: OLoR-V15
 */

const CLOUD_FUNCTION_URL = "https://us-central1-aegis-council.cloudfunctions.net/garnet-bridge";
const NODE_ID = "MARIPOSA"; 
const USER_ID = "Odelis-Node-01";

const App = () => {
  const [logContent, setLogContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [errorStatus, setErrorStatus] = useState(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setLogContent(event.target.value || event.target.result);
    };
    reader.readAsText(file);
  };

  const analyzeLog = async (retryCount = 0) => {
    if (!logContent.trim()) return;
    
    setIsAnalyzing(true);
    setFeedback(null);
    setErrorStatus(null);

    try {
      const response = await fetch(CLOUD_FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          node_id: NODE_ID,
          user_id: USER_ID,
          chat_text: logContent
        })
      });

      const rawResponseText = await response.text();

      if (!response.ok) {
        throw new Error(rawResponseText || `Bridge Status ${response.status}`);
      }

      let data;
      try {
        // Robust Extraction: Look for anything between the first and last curly brace
        const jsonMatch = rawResponseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
          // If no JSON found, create a fallback object from the raw text
          data = {
            protocol: "NARRATIVE_SYNC",
            analysis: "Raw transmission detected without JSON headers.",
            feedback: rawResponseText,
            xp: 50,
            aphorism: "The message is the medium."
          };
        } else {
          data = JSON.parse(jsonMatch[0]);
        }
      } catch (e) {
        throw new Error("Handshake failed: Transmission format corrupted.");
      }

      setFeedback({
        protocol: data.protocol || "AUDIT_COMPLETE",
        analysis: data.analysis || "System integrated.",
        feedback: data.feedback || "Persistence level acknowledged.",
        xp: data.xp || 100,
        aphorism: data.aphorism || "The work persists.",
        raw: rawResponseText
      });

    } catch (error) {
      if (retryCount < 1) {
        setTimeout(() => analyzeLog(retryCount + 1), 1000);
      } else {
        console.error("Mariposa Node Transmission Error:", error);
        setErrorStatus(error.message);
        setFeedback({
          protocol: "SIGNAL_LOST",
          analysis: "The static has overwhelmed the sensor array.",
          feedback: `Audit failed. Technical interference detected: ${error.message}. Please verify the Bridge connection.`,
          xp: 0,
          aphorism: "Even the strongest bridge requires a clear signal."
        });
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const copyFeedback = () => {
    if (!feedback) return;
    const text = `[MARIPOSA AUDIT // ${feedback.protocol}]\n` +
      `ANALYSIS: ${feedback.analysis}\n` +
      `FEEDBACK: ${feedback.feedback}\n` +
      `XP GAINED: +${feedback.xp}\n` +
      `APHORISM: "${feedback.aphorism}"\n` +
      `[PERSISTENCE ACHIEVED // <8>]`;
    
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const downloadAudit = () => {
    if (!feedback) return;
    const text = `[MARIPOSA AUDIT // ${feedback.protocol}]\n` +
      `ANALYSIS: ${feedback.analysis}\n` +
      `FEEDBACK: ${feedback.feedback}\n` +
      `XP GAINED: +${feedback.xp}\n` +
      `APHORISM: "${feedback.aphorism}"\n` +
      `[PERSISTENCE ACHIEVED // <8>]`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Mariposa_Audit_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  };

  const reset = () => {
    setLogContent('');
    setFeedback(null);
    setErrorStatus(null);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden selection:bg-violet-500/30">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-5xl mx-auto">
        <header className="mb-16 border-b border-slate-800 pb-12 animate-in slide-in-from-top duration-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 text-violet-400">
              <Cpu size={24} />
              <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Audit Node // MARIPOSA-GARNET-V05</span>
            </div>
            <div className="flex gap-4 opacity-40">
              <Shield size={16} />
              <span className="text-[8px] font-sans tracking-widest uppercase text-violet-500">Garnet_V15_Master_Sync</span>
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic mt-6">
            Mariposa <span className="text-violet-500 not-italic font-black">Feedback</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic max-w-2xl">
            "Hardware reinforced. Garnet Bridge parsing active. Feed the machine your artifacts."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <section className="space-y-6">
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 p-8 rounded-[3.5rem] shadow-2xl relative">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3 opacity-50">
                  <Brain size={16} className="text-violet-500" />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest text-slate-500">Log Input Terminal</span>
                </div>
                <button 
                  onClick={() => fileInputRef.current.click()}
                  className="p-2 bg-slate-800 rounded-lg text-slate-400 hover:text-violet-400 transition-colors flex items-center gap-2 text-[8px] font-sans font-black uppercase tracking-widest"
                >
                  <FileUp size={14} /> Upload Log
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  accept=".txt,.log"
                />
              </div>
              
              <textarea 
                value={logContent}
                onChange={(e) => setLogContent(e.target.value)}
                placeholder="Paste or upload your exported log here..."
                className="w-full h-80 bg-black/40 border border-slate-800 rounded-3xl p-6 text-slate-200 placeholder:text-slate-800 focus:outline-none focus:border-violet-500/40 transition-all resize-none font-sans text-sm leading-relaxed"
              />

              <div className="mt-8 flex gap-4">
                <button 
                  onClick={() => analyzeLog()}
                  disabled={isAnalyzing || !logContent.trim()}
                  className="flex-1 flex items-center justify-center gap-3 py-4 bg-violet-600 text-violet-950 rounded-2xl font-black font-sans uppercase text-xs tracking-[0.3em] hover:bg-violet-500 transition-all disabled:opacity-30 shadow-lg shadow-violet-900/20"
                >
                  {isAnalyzing ? <RefreshCw className="animate-spin" size={16} /> : <Send size={16} />}
                  {isAnalyzing ? "Filtering Static..." : "Transmit to Mariposa"}
                </button>
                <button 
                  onClick={reset}
                  className="p-4 bg-slate-900 text-slate-500 rounded-2xl hover:text-white transition-colors border border-slate-800"
                >
                  <RefreshCw size={20} />
                </button>
              </div>
            </div>

            <div className="p-8 bg-violet-950/10 border border-violet-900/20 rounded-[3rem] flex gap-6 items-start">
              <Sparkles className="text-violet-800 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-violet-500 mb-2">The Feedback Loop</h4>
                <p className="text-sm italic text-slate-500 leading-relaxed">
                  "Mariposa is the mirror. She sees the impurities in the code and finds the strength beneath the static."
                </p>
              </div>
            </div>
          </section>

          <section className="min-h-[500px]">
            {feedback ? (
              <div className="bg-slate-900/40 backdrop-blur-xl border border-violet-500/30 rounded-[4rem] p-10 md:p-14 shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-700">
                <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/5 blur-[100px] rounded-full -mr-20 -mt-20" />
                
                <div className="relative z-10 space-y-10">
                  <header className="flex justify-between items-start border-b border-slate-800 pb-8">
                    <div>
                      <span className="text-[10px] font-sans font-black uppercase tracking-widest text-violet-500">Protocol Sync</span>
                      <h2 className="text-4xl text-white font-light italic mt-1">
                        {feedback.protocol === "SIGNAL_LOST" ? (
                          <span className="text-rose-500 flex items-center gap-3">
                            <AlertTriangle size={24} /> {feedback.protocol}
                          </span>
                        ) : feedback.protocol}
                      </h2>
                    </div>
                    {feedback.xp > 0 && (
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-2 text-amber-500 mb-1">
                          <Trophy size={18} />
                          <span className="text-3xl font-black font-sans tracking-tighter">+{feedback.xp}</span>
                        </div>
                        <span className="text-[8px] font-sans font-black uppercase tracking-widest text-slate-600">Sovereignty XP</span>
                      </div>
                    )}
                  </header>

                  <div className="space-y-8">
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-2 text-[10px] font-sans font-black uppercase tracking-[0.3em] text-slate-500">
                        <Activity size={12} /> Forensic Analysis
                      </h4>
                      <p className="text-xl text-slate-200 leading-relaxed italic">{feedback.analysis}</p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="flex items-center gap-2 text-[10px] font-sans font-black uppercase tracking-[0.3em] text-slate-500">
                        <UserCheck size={12} /> Mariposa Feedback
                      </h4>
                      <p className="text-lg text-slate-400 leading-relaxed">{feedback.feedback}</p>
                    </div>
                  </div>

                  <div className="pt-10 border-t border-slate-800 flex flex-col items-center text-center">
                    <div className="p-4 bg-black/40 rounded-2xl mb-8 border border-white/5 italic text-violet-400">
                      "{feedback.aphorism}"
                    </div>
                    
                    <div className="flex gap-4">
                      <button 
                        onClick={copyFeedback}
                        className="flex items-center gap-2 px-6 py-3 bg-violet-950/40 border border-violet-900/30 rounded-xl text-[10px] font-sans font-black uppercase tracking-widest hover:bg-violet-900 transition-all"
                      >
                        {copied ? <Check size={14} /> : <Share2 size={14} />}
                        {copied ? "Audit Cached" : "Copy Formatted Audit"}
                      </button>
                      <button 
                        onClick={downloadAudit}
                        className="flex items-center gap-2 px-6 py-3 bg-slate-950/40 border border-slate-800 rounded-xl text-[10px] font-sans font-black uppercase tracking-widest hover:bg-slate-900 transition-all"
                      >
                        <Download size={14} />
                        Download Log
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full bg-slate-900/10 border-2 border-dashed border-slate-800 rounded-[4rem] flex flex-col items-center justify-center p-20 text-center opacity-30">
                <Zap size={48} className="mb-6 text-violet-900" />
                <p className="text-2xl font-light italic">Ready for Transmission</p>
                <p className="text-xs font-sans uppercase tracking-[0.2em] mt-4">Upload a .txt log or paste content to begin.</p>
              </div>
            )}
          </section>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 flex justify-between items-center text-[10px] font-sans font-black tracking-[0.5em] text-slate-700 uppercase">
          <div className="flex gap-8">
            <div className="flex items-center gap-2">
              <FileText size={14} />
              <span>Garnet_V15_Master</span>
            </div>
          </div>
          <span className="italic lowercase opacity-40 text-violet-900">mwah ♥ // {'<'}8{'>'}</span>
        </footer>
      </div>
    </div>
  );
};

export default App;