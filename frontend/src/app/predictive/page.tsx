"use client";
import { useState } from "react";
import { API_BASE } from "@/lib/api";
export default function Predictive(){
 const [file,setFile]=useState<File|null>(null);const [threshold,setThreshold]=useState("0.05");const [result,setResult]=useState<any>(null);const [error,setError]=useState("");
 async function analyze(){if(!file){setError("Choose a CSV dataset.");return}setError("");const fd=new FormData();fd.append("file",file);fd.append("contamination",threshold);const r=await fetch(`${API_BASE}/api/v1/predictive/analyze`,{method:"POST",body:fd});if(!r.ok){setError(await r.text());return}setResult(await r.json())}
 return <><div className="page-heading"><div><h1>Predictive Intelligence</h1><p>Sensor analytics and unsupervised anomaly detection</p></div><button className="button primary" onClick={analyze}>Analyze Dataset</button></div>
 {error&&<div className="notice" style={{marginBottom:14}}>{error}</div>}
 <div className="grid grid-3"><div className="card"><div className="card-header"><h2>Dataset</h2><span>CSV</span></div><div className="upload"><input type="file" accept=".csv,text/csv" onChange={e=>setFile(e.target.files?.[0]??null)}/><p>{file?.name??"Select sensor CSV"}</p></div></div>
 <div className="card"><div className="card-header"><h2>Configuration</h2><span>Isolation Forest</span></div><label className="field">Contamination<input type="number" min=".01" max=".5" step=".01" value={threshold} onChange={e=>setThreshold(e.target.value)}/></label></div>
 <div className="card"><div className="card-header"><h2>Summary</h2><span>{result?"Complete":"No analysis"}</span></div>{result?<><div className="metric-value">{result.rows}</div><div className="metric-detail">{result.anomaly_count} anomalies in {result.features_used} numeric features</div></>:<div className="notice">Upload a CSV to begin.</div>}</div></div>
 {result&&<div className="card" style={{marginTop:14}}><div className="card-header"><h2>Detected observations</h2><span>Scores are not failure probabilities</span></div><table className="table"><thead><tr><th>Row</th><th>Anomaly score</th><th>Next step</th></tr></thead><tbody>{result.anomalies.slice(0,10).map((x:any)=><tr key={x.row_index}><td>{x.row_index}</td><td>{x.score.toFixed(4)}</td><td>{x.recommendation}</td></tr>)}</tbody></table></div>}</>;
}
