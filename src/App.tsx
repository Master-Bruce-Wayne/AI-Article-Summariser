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
    <div>
      <h2>AI Summariser</h2>
      <div>
        <select value={depth} onChange={(e) => setDepth(e.target.value)}>
          <option value="brief">Brief</option>
          <option value="detailed">Detailed</option>
          <option value="bullet-points">Bullet Points</option>
        </select>

        <button onClick={handleSummarise}>
          {loading?"Summarizing...":"Summarize"} 
        </button>
        <button onClick={handleCopy}>Copy</button>
      </div>
        <div className="mt-4 p-3 border rounded-md h-48 overflow-y-auto text-sm whitespace-pre-wrap bg-gray-50 text-black">
          {summary || "Your summary will appear here..."}
        </div>

    </div>
  )
}

export default App
