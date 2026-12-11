import React, { useState } from 'react';
import { base } from '../config/site';
import { Tags } from '../components/Tags';

const inventoryScreens = [
  {file:'dashboard', title:'Sales dashboard', description:'Consolidated sales, collections, receivables and operational alerts across branches.'},
  {file:'inventory', title:'Inventory management', description:'Product records, branch-level stock, units of measurement and replenishment monitoring.'},
  {file:'sales', title:'Sales & payments', description:'Invoice tracking, credit sales, partial payments and bulk collections.'},
  {file:'admin', title:'System administration', description:'Role-based permissions, branch restrictions and authorized device management.'}
];

export function InventoryCase(){
 const [active,setActive]=useState(0);
 const screen=inventoryScreens[active];
 const move=delta=>setActive(i=>(i+delta+inventoryScreens.length)%inventoryScreens.length);
 const imageUrl=item=>`${base}/assets/inventory/${item.file}.webp`;
 return <article className="inv-case">
  <a className="inv-back" href="/projects">All projects</a>
  <header className="inv-heading"><p className="inv-label">Independent project / Business systems</p><h1>Inventory &amp; Sales<br/>Management System</h1><p className="inv-lead">A custom multi-branch system that brings inventory, sales and collections into one place for an established auto and motorcycle parts business.</p><Tags items={['Next.js','Prisma','Supabase','PostgreSQL','Vercel']}/></header>
  <div className="inv-meta"><div><small>My role</small><strong>End-to-end project owner</strong></div><div><small>Scope</small><strong>Development &amp; implementation</strong></div><div><small>Status</small><strong>In operational use</strong></div></div>
  <section className="inv-gallery" aria-label="System screenshot gallery" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}}}>
   <div className="inv-gallery-head"><div><p className="inv-label">Product walkthrough</p><h2>{screen.title}</h2></div><div className="inv-controls"><span aria-live="polite">{String(active+1).padStart(2,'0')} / 04</span><button type="button" onClick={()=>move(-1)} aria-label="Previous screenshot">‹</button><button type="button" onClick={()=>move(1)} aria-label="Next screenshot">›</button></div></div>
   <a className="inv-image" href={imageUrl(screen)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${screen.title} screenshot at full size`}><img src={imageUrl(screen)} alt={`${screen.title} demo interface`} /></a>
   <div className="inv-caption" aria-live="polite"><p>{screen.description}</p><a href={imageUrl(screen)} target="_blank" rel="noopener noreferrer">Full size</a></div>
   <div className="inv-thumbs">{inventoryScreens.map((item,i)=><button key={item.file} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><img src={imageUrl(item)} alt="" loading="lazy"/><span>{item.title}</span></button>)}</div>
   <p className="inv-disclaimer">Portfolio preview using illustrative data. Actual client records are not displayed.</p>
  </section>
  <section className="inv-story"><div><p className="inv-label">The challenge</p><h2>Moving beyond manual operations.</h2></div><p>The business relied on manual stock tracking and sales records, limiting inventory visibility and making it difficult for owners to monitor transactions across locations.</p></section>
  <section className="inv-story"><div><p className="inv-label">My contribution</p><h2>From discovery to rollout.</h2></div><div className="inv-steps">{[['Discover','Gathered requirements and mapped existing business workflows.'],['Build','Designed and developed inventory, sales, payment and access-control workflows.'],['Implement','Prepared and migrated data, configured branches and trained users.'],['Support','Deployed the system and continue to provide operational support and improvements.']].map(([title,desc],i)=><div key={title}><span>0{i+1}</span><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div></section>
  <section className="inv-story"><div><p className="inv-label">Outcome</p><h2>A centralized view of the business.</h2></div><p>The system is in use, improving inventory visibility, sales recording and owner monitoring while reducing reliance on manual workflows.</p></section>
 </article>;
}
