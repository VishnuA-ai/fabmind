"use client";
import {useState} from "react";
export default function DigitalTwin(){
 const [stage,setStage]=useState("Lithography");const [temp,setTemp]=useState("65");const [run,setRun]=useState(false);
 const stages=["Wafer Processing","Lithography","Etching","Deposition","Inspection","Quality Control"];
 return <><div className="page-heading"><div><h1>Digital Twin Studio</h1><p>Interactive simulated manufacturing line — all values are synthetic</p></div><span className="tag amber">Simulation only</span></div>
 <div className="grid grid-3"><div className="card"><div className="card-header"><h2>Process Line</h2><span>Selectable stages</span></div>{stages.map((s,i)=><button key={s} onClick={()=>setStage(s)} className="button" style={{width:"100%",justifyContent:"space-between",marginBottom:6,background:stage===s?"#163947":"#101821"}}><span>{i+1}. {s}</span><span className="tag">{stage===s?"Selected":"Idle"}</span></button>)}</div>
 <div className="card" style={{gridColumn:"span 2"}}><div className="card-header"><h2>{stage}</h2><span>Synthetic 3D scene</span></div><div style={{height:330,border:"1px solid var(--line)",borderRadius:6,background:"radial-gradient(circle at 50% 48%,#17313a 0,#0c141c 48%,#080d14 100%)",display:"grid",placeItems:"center",position:"relative",overflow:"hidden"}}>
 <div style={{width:180,height:180,border:"2px solid #3d6f7d",borderRadius:"50%",boxShadow:"0 0 0 22px #111c25,0 0 0 23px #29434e",display:"grid",placeItems:"center",transform:"perspective(300px) rotateX(58deg)"}}><div style={{width:95,height:95,border:"1px dashed #58aebd",borderRadius:"50%"}}/></div>
 <div style={{position:"absolute",left:18,bottom:16,color:"#89a6b3",fontSize:11}}>SIM · {stage.toUpperCase()} · {run?"SCENARIO RUNNING":"READY"}</div>
 </div></div></div>
 <div className="grid grid-3" style={{marginTop:14}}><div className="card"><label className="field">Chamber temperature (°C)<input type="number" value={temp} onChange={e=>setTemp(e.target.value)}/></label></div><div className="card"><label className="field">Anomaly injection<select><option>None</option><option>Temperature drift</option><option>Pressure spike</option><option>Particle contamination</option></select></label></div><div className="card" style={{display:"flex",alignItems:"end"}}><button className="button primary" style={{width:"100%",justifyContent:"center"}} onClick={()=>setRun(v=>!v)}>{run?"Stop Scenario":"Run Scenario"}</button></div></div>
 {run&&<div className="notice" style={{marginTop:14}}>Scenario result: <strong>simulated temperature {temp}°C</strong>. This result is generated for comparison and is not a real process outcome.</div>}</>;
}
