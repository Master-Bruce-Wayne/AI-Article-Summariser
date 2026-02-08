/// <reference types="chrome"/>

import "./App.css"
import { useState } from "react";

function App() {
  const [loading, setLoading]=useState<boolean>(false);
  const [depth,setDepth] = useState<string>("brief");
  // const [summary,setSummary] = useState<string>("");

  // gemini api integration
  const handleSummarise = async () => {
    setLoading(true); // setSummary("");

    try {
      let [tab] = await chrome.tabs.query({ active:true, currentWindow:true });
      if(!tab.id) { return; }

      const data = await chrome.scripting.executeScript({
        target: {tabId:tab.id},
        func: () => document.body.innerText,
      });
      // console.log("Data fetched:",data);
      // alert("Data fetched!");

      const response=data[0].result;
      setLoading(false);
    }
    catch(err) {
      alert(err);
      console.log(err);
    }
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
        <button>Copy</button>
      </div>
    </div>
  )
}

export default App
