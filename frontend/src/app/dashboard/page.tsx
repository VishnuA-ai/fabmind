const metrics=[
["Wafer Samples","0","No dataset uploaded"],
["Anomalies Detected","—","Awaiting sensor analysis"],
["Active Experiments","0","No experiment run"],
["System Status","Local","Backend-ready"],
];
export default function DashboardPage(){
 return <>
 <div className="page-heading"><div><h1>Command Center</h1><p>Manufacturing intelligence overview — live application state</p></div><button className="button primary">Run Analysis</button></div>
 <div className="grid grid-4">{metrics.map(([l,v,d])=> <div className="card metric" key={l}><div className="metric-label">{l}</div><div className="metric-value">{v}</div><div className="metric-detail">{d}</div></div>)}</div>
 <div className="grid grid-2" style={{marginTop:14}}>
  <div className="card"><div className="card-header"><h2>Wafer Defect Distribution</h2><span>Real data only</span></div><div className="notice"><strong>No dataset loaded.</strong> Upload wafer images in Wafer Vision Lab to populate this view.</div></div>
  <div className="card"><div className="card-header"><h2>Sensor Anomaly Trend</h2><span>Real data only</span></div><div className="notice"><strong>No CSV analyzed.</strong> Upload manufacturing sensor data in Predictive Intelligence.</div></div>
 </div>
  <div className="grid grid-2" style={{marginTop:14}}>
  <div className="card"><div className="card-header"><h2>Recent Activity</h2><span>Session history</span></div><table className="table"><tbody><tr><td>No analyses yet</td><td><span className="tag">Pending data</span></td></tr></tbody></table></div>
  <div className="card"><div className="card-header"><h2>System Health</h2><span>Local services</span></div><table className="table"><tbody><tr><td>Frontend</td><td><span className="tag cyan">Operational</span></td></tr><tr><td>Backend API</td><td><span className="tag">Check health</span></td></tr><tr><td>PostgreSQL</td><td><span className="tag amber">SQLite fallback</span></td></tr></tbody></table></div>
 </div>
 </>;
}
