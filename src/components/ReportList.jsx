import ReportItem from './ReportItem.jsx'

function ReportList({ reports }) {
  return (
    <section className="reports-section" aria-labelledby="reports-heading">
      <div className="section-heading">
        <h2 id="reports-heading">登録済み日報</h2>
        <span>{reports.length}件</span>
      </div>

      {reports.length === 0 ? (
        <p className="empty-message">登録された日報はまだありません。</p>
      ) : (
        <ul className="report-list">
          {reports.map((report) => (
            <ReportItem key={report.id} report={report} />
          ))}
        </ul>
      )}
    </section>
  )
}

export default ReportList
