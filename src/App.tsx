/// <reference types="chrome"/>

import "./App.css"
import { useState } from "react";

function App() {
  const [depth,setDepth] =useState<string>("brief");

  const handleSummarise = async () => {
    // gemini api integration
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

        <button onClick={handleSummarise}>Summarize</button>
        <button>Copy</button>
      </div>
    </div>
  )
}

export default App
