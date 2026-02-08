/// <reference types="chrome"/>

import "./App.css"
import { useState } from "react";
import { fetchAPIdata } from "./services/gemini-api.ts";

function App() {
  const [loading, setLoading]=useState<boolean>(false);
  const [depth,setDepth] = useState<string>("brief");
  const [summary,setSummary] = useState<string>("");

  // gemini api integration
  const handleSummarise = async () => {
    setLoading(true);  setSummary("");

    try {
      let [tab] = await chrome.tabs.query({ active:true, currentWindow:true });
      if(!tab.id) { return; }

      const data = await chrome.scripting.executeScript({
        target: {tabId:tab.id},
        func: () => document.body.innerText,
      });
      // console.log("Data fetched:",data);
      // alert("Data fetched!");

      if(!data || !data[0].result) { setSummary("Some error popped up.."); }
      const response=data[0].result as string;
      if(!response) { setSummary("Some error popped up.."); }

      const outputText = await fetchAPIdata(response,depth);

      setSummary(outputText); setLoading(false);
    }
    catch(err) {
      alert(err);
      // console.log(err);
      setSummary("Error popped up! fix it");
    }
  }

  const handleCopy = async() => {
    await navigator.clipboard.writeText(summary);
    alert("Copied to clipboard!");
  }
  
  return (
    <div className="w-[360px] min-h-[420px] max-h-[520px] flex flex-col overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-200 text-sm leading-normal box-border">
      <header className="shrink-0 px-5 pt-5 pb-4 text-center border-b border-white/10">
        <span className="inline-flex items-center justify-center w-10 h-10 mb-2.5 bg-gradient-to-br from-indigo-500 to-violet-600 text-white text-lg rounded-lg shadow-lg shadow-indigo-500/30" aria-hidden>◇</span>
        <h1 className="m-0 text-[1.35rem] font-bold tracking-tight text-white">AI Summariser</h1>
        <p className="mt-1 text-xs text-slate-400">Summarise any page in one click</p>
      </header>

      <div className="shrink-0 px-5 py-4 flex flex-col gap-3">
        <label className="text-xs font-semibold uppercase tracking-widest text-slate-400" htmlFor="depth-select">Summary style</label>
        <select
          id="depth-select"
          className="popup-select w-full py-2.5 pl-3 pr-10 bg-white/5 border border-white/10 rounded-lg text-slate-200 text-[0.9rem] cursor-pointer transition-[border-color,box-shadow] duration-200 hover:border-white/20 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/35"
          value={depth}
          onChange={(e) => setDepth(e.target.value)}
        >
          <option value="brief">Brief</option>
          <option value="detailed">Detailed</option>
          <option value="bullet-points">Bullet Points</option>
        </select>

        <div className="flex gap-2.5 mt-1">
          <button
            type="button"
            className="flex-1 py-3 px-4 rounded-lg text-[0.9rem] font-semibold inline-flex items-center justify-center gap-2 border-0 cursor-pointer transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-br from-indigo-500 to-violet-800 text-white shadow-lg shadow-indigo-500/30 hover:enabled:from-indigo-400 hover:enabled:to-violet-700 hover:enabled:shadow-indigo-500/40"
            onClick={handleSummarise}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden />
                Summarizing…
              </>
            ) : (
              "Summarize"
            )}
          </button>
          <button
            type="button"
            className="flex-1 py-3 px-4 rounded-lg text-[0.9rem] font-semibold inline-flex items-center justify-center gap-2 bg-white/5 text-slate-200 border border-white/10 cursor-pointer transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed hover:enabled:bg-white/10 hover:enabled:border-white/20"
            onClick={handleCopy}
            disabled={!summary}
          >
            Copy
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-40 px-5 pb-5 overflow-hidden flex flex-col">
        <div
          className={`popup-summary flex-1 min-h-40 py-3.5 px-4 bg-white/5 border border-white/10 rounded-lg text-[0.875rem] leading-relaxed text-slate-200 whitespace-pre-wrap break-words overflow-y-auto transition-[border-color,box-shadow] duration-200 focus-within:border-white/20 ${!summary && !loading ? "text-slate-400" : ""}`}
          role="region"
          aria-label="Summary"
        >
          {summary || "Your summary will appear here…"}
        </div>
      </div>
    </div>
  )
}

export default App
