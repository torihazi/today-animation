import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [yearVisible, setYearVisible] = useState(false)
  const [monthVisible, setMonthVisible] = useState(false)
  const [dayVisible, setDayVisible] = useState(false)

  useEffect(() => {
    // 段階的にアニメーションを表示
    setTimeout(() => setYearVisible(true), 200)
    setTimeout(() => setMonthVisible(true), 400)
    setTimeout(() => setDayVisible(true), 600)
  }, [])

  return (
    <div className="app-container">
      <div className="sparkles">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="sparkle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`
          }}></div>
        ))}
      </div>
      <div className="date-container">
        <div className={`date-item ${yearVisible ? 'visible' : ''}`}>
          <span className="number">2025</span>
        </div>
        <div className="separator">/</div>
        <div className={`date-item ${monthVisible ? 'visible' : ''}`}>
          <span className="number">12</span>
        </div>
        <div className="separator">/</div>
        <div className={`date-item ${dayVisible ? 'visible' : ''}`}>
          <span className="number">28</span>
        </div>
      </div>
    </div>
  )
}

export default App
