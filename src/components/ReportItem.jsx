function ReportItem({ report }) {
  return (
    <li className="report-card">
      <h3>{report.siteName}</h3>
      <dl>
        <div>
          <dt>作業時間</dt>
          <dd>{report.workHours}時間</dd>
        </div>
        <div>
          <dt>特記事項</dt>
          <dd>{report.notes || 'なし'}</dd>
        </div>
      </dl>
    </li>
  )
}

export default ReportItem
