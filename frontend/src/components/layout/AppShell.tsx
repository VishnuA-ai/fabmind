"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Boxes, ClipboardCheck, FlaskConical, Gauge, LayoutDashboard, MessageSquareText, Microscope, Search, Settings, ShieldCheck, Upload } from "lucide-react";

const nav = [
  ["/dashboard","Command Center",LayoutDashboard],["/wafer-lab","Wafer Vision Lab",Microscope],
  ["/predictive","Predictive Intelligence",Gauge],["/engineering-agent","Engineering AI",MessageSquareText],
  ["/digital-twin","Digital Twin Studio",Boxes],["/research-lab","Research Laboratory",FlaskConical],
  ["/investigations","Investigations",ShieldCheck],["/reports","Reports",ClipboardCheck],["/settings","Settings",Settings],
] as const;

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark">FX</div><span>FABMIND X</span></div>
        <nav className="nav">
          {nav.map(([href,label,Icon]) => <Link className={pathname.startsWith(href) ? "active" : ""} href={href} key={href}><Icon size={17}/>{label}</Link>)}
        </nav>
        <div className="sidebar-foot"><span className="status-dot"/>Local research environment</div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">FabMind X / <strong>{nav.find(([href])=>pathname.startsWith(href))?.[1] ?? "Workspace"}</strong></div>
          <div className="top-actions">
            <button className="icon-btn" aria-label="Global search"><Search size={16}/></button>
            <button className="icon-btn" aria-label="Notifications"><Bell size={16}/></button>
            <button className="workspace">Research Workspace</button>
            <button className="icon-btn" aria-label="Upload"><Upload size={16}/></button>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
