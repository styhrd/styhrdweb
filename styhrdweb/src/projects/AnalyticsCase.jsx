import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { Tags } from '../components/Tags';

const analyticsStages=[
  {title:'Prepare',label:'Data preparation',icon:'server',description:'Consolidate operational records, standardize formats and clean source data before analysis.',example:'Automated data cleaning and structured datasets.'},
  {title:'Validate',label:'Data accuracy',icon:'credentials',description:'Review completeness, consistency and discrepancies in the underlying data so reports reflect reliable information.',example:'Data quality checks before reporting.'},
  {title:'Analyze',label:'Business analysis',icon:'chart',description:'Translate operational data into meaningful trends, comparisons and forecasts that address business questions.',example:'Occupancy forecasting and booking performance analysis.'},
  {title:'Communicate',label:'Executive reporting',icon:'blog',description:'Present findings in clear reports and dashboards for executive management and operations, with emphasis on what matters for decisions.',example:'Management reporting and operational decision support.'}
];

export function AnalyticsCase(){
  const [stage,setStage]=useState(0);
  const current=analyticsStages[stage];
  return <article className="collo-case bi-case">
    <a className="collo-back" href="/projects">All projects</a>
    <header className="collo-heading"><p className="collo-label">Professional initiative / Pointblue</p><h1>Business Intelligence</h1><h2>Data accuracy, analysis & executive reporting</h2><p className="collo-lead">Turning operational records into reliable information and meaningful insights for executive management and business operations.</p></header>
    <section className="bi-principle"><p className="collo-label">01 / Data integrity</p><h2>Better decisions start with reliable data.</h2><p>My work goes beyond producing reports. I focus on preparing and validating the underlying data, understanding the business context, and communicating findings that support informed decisions.</p></section>
    <section aria-labelledby="bi-flow-title"><div className="collo-section-intro"><p className="collo-label">02 / Analytical workflow</p><h2 id="bi-flow-title">From raw data to meaningful insights.</h2><p>Select a stage to explore my approach.</p></div><div className="bi-flow"><div className="bi-stages" aria-label="Analytical workflow stages">{analyticsStages.map((s,i)=><button type="button" key={s.title} aria-pressed={stage===i} onClick={()=>setStage(i)}><span className="bi-number">0{i+1}</span><Icon name={s.icon}/><strong>{s.title}</strong></button>)}</div><div className="bi-stage-detail" aria-live="polite"><div><p className="collo-label">{current.label}</p><h2>{current.title==='Validate'?'Accuracy before analysis.':current.label}</h2></div><div><p>{current.description}</p><p className="bi-example">{current.example}</p></div></div></div></section>
    <section aria-labelledby="bi-output-title"><div className="collo-section-intro"><p className="collo-label">03 / Applied analytics</p><h2 id="bi-output-title">Insights that matter to the business.</h2></div><div className="bi-outputs">{[{title:'Occupancy forecasting',description:'Analyze occupancy patterns and future expectations to support planning.'},{title:'Booking performance',description:'Track bookings against targets to help management understand performance.'},{title:'Executive & operational reporting',description:'Summarize key findings and trends in accessible reports for leadership and operational teams.'}].map(item=><div key={item.title}><h3>{item.title}</h3><p>{item.description}</p></div>)}</div></section>
    <section className="collo-outcome"><div><p className="collo-label">04 / Tools & approach</p><h2>Technology supports the analysis.</h2></div><div><p>I use Excel, Google Sheets and AI-assisted workflows to streamline data preparation and reporting, with accuracy and business relevance as the priorities.</p><Tags items={['Data preparation','Data validation','Excel','Google Sheets','AI-assisted analytics','Executive reporting']}/></div></section>
    <a className="collo-back" href="/projects">Explore other projects</a>
  </article>;
}
