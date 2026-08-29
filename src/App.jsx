import { useState } from 'react'
import ReportForm from './components/ReportForm.jsx'
import ReportList from './components/ReportList.jsx'

function App() {
  const [reports, setReports] = useState([])

  const addReport = (newReport) => {
    setReports((currentReports) => [newReport, ...currentReports])
  }

  return (
    <main>
      <header className="page-header">
        <p className="eyebrow">ナカムラ建設</p>
        <h1>日報入力</h1>
        <p>今日の作業内容を入力してください。</p>
      </header>

      <ReportForm onAddReport={addReport} />
      <ReportList reports={reports} />
    </main>
  )
}

export default App
