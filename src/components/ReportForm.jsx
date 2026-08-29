import { useState } from 'react'

function ReportForm({ onAddReport }) {
  const [siteName, setSiteName] = useState('')
  const [workHours, setWorkHours] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const newReport = {
      id: Date.now(),
      siteName: siteName.trim(),
      workHours: Number(workHours),
      notes: notes.trim(),
    }

    onAddReport(newReport)
    setSiteName('')
    setWorkHours('')
    setNotes('')
    setMessage('日報を登録しました。')
  }

  return (
    <section className="card" aria-labelledby="form-heading">
      <h2 id="form-heading">新しい日報</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="site-name">
          現場名
          <span className="required">必須</span>
        </label>
        <input
          id="site-name"
          type="text"
          value={siteName}
          onChange={(event) => setSiteName(event.target.value)}
          placeholder="例：渋谷駅前ビル新築工事"
          required
        />

        <label htmlFor="work-hours">
          作業時間
          <span className="required">必須</span>
        </label>
        <div className="input-with-unit">
          <input
            id="work-hours"
            type="number"
            min="0.5"
            max="24"
            step="0.5"
            value={workHours}
            onChange={(event) => setWorkHours(event.target.value)}
            placeholder="8"
            required
          />
          <span>時間</span>
        </div>

        <label htmlFor="notes">特記事項</label>
        <textarea
          id="notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="例：雨天のため午後の作業を一部中止"
          rows="4"
        />

        <button className="submit-button" type="submit">
          日報を登録する
        </button>
      </form>

      <p className="success-message" aria-live="polite">
        {message}
      </p>
    </section>
  )
}

export default ReportForm
