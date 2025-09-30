import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(1000000)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMRhvghjvf
        </p>
        <div className="button-row">
          <button onClick={() => alert('Primary button clicked')}>Primary</button>
          <button onClick={() => alert('Secondary button clicked')}>Secondary</button>
        </div>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <div className="points-wrap">
        <h2>Project Highlights</h2>
        <ul className="points">
          <li>清楚的專案結構與檔案配置</li>
          <li>快速開發與熱更新體驗</li>
          <li>可重用的元件與樣式</li>
          <li>易於擴充的設定與建置流程</li>
        </ul>
      </div>
    </>
  )
}

export default App
