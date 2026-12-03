"use client";
import {useState} from "react";
import {API_BASE} from "@/lib/api";
export default function ResearchLab(){
 const [seed,setSeed]=useState("42");const [file,setFile]=useState<File|null>(null);const [target,setTarget]=useState("");const [result,setResult]=useState<any>(null);const [error,setError]=useState("");
 async function run(){if(!file||!target){setError("Choose a CSV and enter a target column.");return}setError("");const fd=new FormData();fd.append("file",file);fd.append("target",target);fd.append("seed",seed);const r=await fetch(`${API_BASE}/api/v1/experiments/run`,{method:"POST",body:fd});if(!r.ok){setError(await r.text());return}setResult(await r.json())}
 return <><div className="page-heading"><div><h1>Research Laboratory</h1><p>Reproducible classification experiments</p></div><button className="button primary" onClick={run}>Run Experiment</button></div>
 {error&&<div className="notice" style={{marginBottom:14}}>{error}</div>}
 <div className="grid grid-3"><div className="card"><div className="card-header"><h2>Dataset</h2><span>Labeled CSV</span></div><div className="upload"><input type="file" accept=".csv" onChange={e=>setFile(e.target.files?.[0]??null)}/><p>{file?.name??"Select training data"}</p></div></div><div className="card"><label className="field">Target column<input value={target} onChange={e=>setTarget(e.target.value)} placeholder="e.g. defect_class"/></label></div><div className="card"><label className="field">Random seed<input type="number" value={seed} onChange={e=>setSeed(e.target.value)}/></label></div></div>
 {result&&<div className="grid grid-4" style={{marginTop:14}}>{Object.entries(result.metrics).map(([k,v])=><div className="card metric" key={k}><div className="metric-label">{k.replace("_"," ").toUpperCase()}</div><div className="metric-value">{typeof v==="number"?(v as number).toFixed(3):String(v)}</div><div className="metric-detail">Test split</div></div>)}</div>}</>;
}
