"use client";
import { useState } from "react";
import { API_BASE } from "@/lib/api";
export default function WaferLab(){
 const [file,setFile]=useState<File|null>(null);const [result,setResult]=useState<any>(null);const [error,setError]=useState("");
 async function analyze(){if(!file){setError("Choose a PNG, JPG or JPEG image.");return}setError("");const fd=new FormData();fd.append("file",file);const r=await fetch(`${API_BASE}/api/v1/wafer/analyze`,{method:"POST",body:fd});if(!r.ok){setError(await r.text());return}setResult(await r.json())}
 return <><div className="page-heading"><div><h1>Wafer Vision Lab</h1><p>Image preprocessing and defect analysis</p></div><button className="button primary" onClick={analyze}>Run Analysis</button></div>
 {error && <div className="notice" style={{marginBottom:14,color:"#f17c7c"}}>{error}</div>}
 <div className="grid grid-2"><div className="card"><div className="card-header"><h2>Wafer Image</h2><span>PNG / JPG / JPEG</span></div><div className="upload"><input type="file" accept=".png,.jpg,.jpeg,image/png,image/jpeg" onChange={e=>setFile(e.target.files?.[0]??null)}/><p>{file?.name ?? "Choose a wafer map image"}</p></div></div>
 <div className="card"><div className="card-header"><h2>Prediction</h2><span>{result?"Analysis complete":"Awaiting analysis"}</span></div>{result?<table className="table"><tbody><tr><td>Predicted class</td><td>{result.predicted_class}</td></tr><tr><td>Confidence</td><td>{(result.confidence*100).toFixed(1)}%</td></tr><tr><td>Method</td><td>{result.method}</td></tr><tr><td colSpan={2} style={{color:"var(--muted)"}}>{result.limitations}</td></tr></tbody></table>:<div className="notice">No prediction available until an image is analyzed.</div>}</div></div></>;
}
