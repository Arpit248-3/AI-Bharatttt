import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const volumeData = [
  { date: 'May 20', Reddit: 3200, Twitter: 2100, News: 800 },
  { date: 'May 27', Reddit: 3500, Twitter: 2400, News: 900 },
  { date: 'Jun 1', Reddit: 4100, Twitter: 2800, News: 1100 },
  { date: 'Jun 6', Reddit: 3800, Twitter: 3200, News: 950 },
  { date: 'Jun 11', Reddit: 5200, Twitter: 3600, News: 1300 },
  { date: 'Jun 15', Reddit: 4400, Twitter: 3100, News: 1050 },
  { date: 'Jun 17', Reddit: 4000, Twitter: 2900, News: 980 },
]

const posts = [
  { id: 'POST-90421', content: 'Metformin gives me nausea every day after lunch', platform: 'Reddit', author: 'u/diabetes_life', sentiment: 'Negative', engagement: '234 comments', date: '2025-06-17' },
  { id: 'POST-90420', content: 'Feeling so much better after switching to insulin pump', platform: 'X (Twitter)', author: '@health_journey', sentiment: 'Positive', engagement: '89 retweets', date: '2025-06-17' },
  { id: 'POST-90419', content: 'Anyone else experiencing dizziness with new medication?', platform: 'Reddit', author: 'u/med_questions', sentiment: 'Negative', engagement: '156 comments', date: '2025-06-16' },
  { id: 'POST-90418', content: 'My doctor switched me to a generic and it works great', platform: 'X (Twitter)', author: '@patient_first', sentiment: 'Positive', engagement: '45 retweets', date: '2025-06-16' },
  { id: 'POST-90417', content: 'Headache won\'t go away after taking the new pills', platform: 'Reddit', author: 'u/side_effects', sentiment: 'Negative', engagement: '312 comments', date: '2025-06-15' },
  { id: 'POST-90416', content: 'Blood sugar levels finally stable with current treatment', platform: 'X (Twitter)', author: '@wellness_update', sentiment: 'Positive', engagement: '67 retweets', date: '2025-06-15' },
]

export default function DataExplorer() {
  return (
    <>
      <div className="filter-bar">
        <select className="filter-select"><option>Project: All Projects</option><option>Diabetes Monitoring</option></select>
        <select className="filter-select"><option>Source: All Sources</option><option>Reddit</option><option>X (Twitter)</option></select>
        <select className="filter-select"><option>Sentiment: All</option><option>Positive</option><option>Negative</option><option>Neutral</option></select>
        <select className="filter-select"><option>Date Range: Last 30 Days</option></select>
        <input className="form-input" placeholder="Search posts..." style={{ maxWidth: 220, padding: '8px 12px', fontSize: 13 }} />
        <button className="btn btn-primary btn-sm">Apply Filters</button>
        <button className="btn btn-secondary btn-sm">Export CSV</button>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header"><span className="card-title">Post Volume by Source</span></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Reddit" fill="#FF4500" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Twitter" fill="#1DA1F2" radius={[3, 3, 0, 0]} />
                <Bar dataKey="News" fill="#64748B" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Engagement Over Time</span></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={volumeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend iconSize={8} wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="Reddit" stroke="#FF4500" strokeWidth={2} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="Twitter" stroke="#1DA1F2" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Posts & Articles</span><span style={{ fontSize: 13, color: 'var(--text2)' }}>18,432 results</span></div>
        <div className="card-body" style={{ padding: 0 }}>
          <table>
            <thead><tr><th>ID</th><th>Content</th><th>Platform</th><th>Author</th><th>Sentiment</th><th>Engagement</th><th>Date</th></tr></thead>
            <tbody>
              {posts.map(p => (
                <tr key={p.id}>
                  <td><strong>{p.id}</strong></td>
                  <td style={{ maxWidth: 280 }}>{p.content}</td>
                  <td><span className="badge badge-neutral">{p.platform}</span></td>
                  <td style={{ color: 'var(--blue)' }}>{p.author}</td>
                  <td><span className={`badge badge-${p.sentiment === 'Positive' ? 'success' : p.sentiment === 'Negative' ? 'danger' : 'warning'}`}>{p.sentiment}</span></td>
                  <td>{p.engagement}</td>
                  <td>{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="pagination">
            <span>Showing 1-6 of 18,432</span>
            <div className="pagination-btns"><button className="active">1</button><button>2</button><button>3</button><button>›</button></div>
          </div>
        </div>
      </div>
    </>
  )
}
