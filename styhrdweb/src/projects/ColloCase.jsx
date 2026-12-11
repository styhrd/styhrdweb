import React, { useState } from 'react';
import { Icon } from '../components/Icon';
import { Tags } from '../components/Tags';

const colloPhases = [
  {title:'Discover', summary:'Define what the business needs.', detail:'Gathered business requirements and consolidated operational needs to establish what the platform needed to support.', tasks:['Business requirements','Workflow assessment','Stakeholder alignment']},
  {title:'Evaluate', summary:'Assess the solution and vendor.', detail:'Managed vendor due diligence and coordinated discussions to align the third-party platform with company requirements.', tasks:['Due diligence','Vendor coordination','Solution evaluation']},
  {title:'Prepare', summary:'Get business data ready for transition.', detail:'Managed data preparation, cleaning and migration activities to support the transition to the new system.', tasks:['Data preparation','Data cleaning','Migration coordination']},
  {title:'Implement', summary:'Bring the platform into operational use.', detail:'Coordinated implementation, onboarding and the operational rollout across business departments.', tasks:['Implementation coordination','User onboarding','Go-live support']},
  {title:'Support', summary:'Keep the system aligned with operations.', detail:'Provide ongoing operational support and coordinate with the vendor on system concerns and improvements.', tasks:['Post-launch support','Vendor coordination','Operational improvements']}
];

const colloStakeholders = [
  {title:'Business stakeholders', sub:'Requirements & objectives', icon:'experience', description:'Consolidate business needs and align implementation priorities with stakeholders.'},
  {title:'Software vendor', sub:'Platform & technical delivery', icon:'code', description:'Coordinate with the third-party software provider on due diligence, implementation and ongoing system concerns.'},
  {title:'Business operations', sub:'Adoption & support', icon:'workflow', description:'Manage data preparation, operational transition, onboarding and post-launch support.'}
];

export function ColloCase(){
  const [stakeholder,setStakeholder]=useState(0);
  return <article className="collo-case">
    <a className="collo-back" href="/projects">All projects</a>
    <header className="collo-heading">
      <p className="collo-label">Professional project / Pointblue</p>
      <h1>Collo</h1>
      <h2>Property Management System Implementation</h2>
      <p className="collo-lead">Managed the end-to-end implementation of a third-party property management platform, from business requirements and vendor evaluation to data migration, operational rollout and ongoing support.</p>
      <div className="collo-meta"><div><small>Role</small><strong>Implementation management</strong></div><div><small>Project type</small><strong>Third-party system adoption</strong></div><div><small>Ownership</small><strong>Implementation & operations</strong></div></div>
      <p className="collo-attribution">The platform was developed by its software vendor. My responsibility was managing its implementation within the company.</p>
    </header>
    <section className="collo-ownership" aria-labelledby="collo-ownership-title">
      <div className="collo-section-intro"><p className="collo-label">01 / Project ownership</p><h2 id="collo-ownership-title">Bridging business and technology.</h2><p>My role connected business requirements, vendor delivery and operational adoption.</p></div>
      <div className="collo-map">
        <div className="collo-map-layout"><svg className="collo-map-lines" viewBox="0 0 600 270" preserveAspectRatio="none" aria-hidden="true"><path d="M300 70 V108 M300 160 V190 H150 V208 M300 190 H450 V208" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg>
          {colloStakeholders.map((s,i)=><button key={s.title} type="button" className={'collo-node collo-node-'+i} aria-pressed={stakeholder===i} onClick={()=>setStakeholder(i)}><Icon name={s.icon}/><strong>{s.title}</strong><span>{s.sub}</span></button>)}
          <div className="collo-map-center"><small>MY ROLE</small><strong>Implementation management</strong></div>
        </div>
        <div className="collo-map-detail" aria-live="polite"><strong>{colloStakeholders[stakeholder].title}</strong><p>{colloStakeholders[stakeholder].description}</p></div>
      </div>
    </section>
    <section aria-labelledby="collo-journey-title"><div className="collo-section-intro"><p className="collo-label">02 / Implementation journey</p><h2 id="collo-journey-title">From requirements to rollout.</h2><p>Explore my involvement at each stage of the implementation.</p></div>
      <div className="collo-phases">{colloPhases.map((p,i)=><details key={p.title} className="collo-phase"><summary><span className="collo-phase-number">{String(i+1).padStart(2,'0')}</span><span className="collo-phase-copy"><strong>{p.title}</strong><span>{p.summary}</span></span><span className="collo-toggle" aria-hidden="true"></span></summary><div className="collo-phase-detail"><p>{p.detail}</p><Tags items={p.tasks}/></div></details>)}</div>
    </section>
    <section className="collo-outcome" aria-labelledby="collo-outcome-title"><div><p className="collo-label">03 / Business outcome</p><h2 id="collo-outcome-title">From platform selection to operational use.</h2></div><div><p>Delivered the implementation of a centralized property management platform, coordinating the transition of business data and workflows into operational use. Continue to support the system and its alignment with business needs.</p><Tags items={['Project management','Business analysis','Vendor management','Data migration','Systems implementation']}/></div></section>
    <a className="collo-back" href="/projects">Explore other projects</a>
  </article>;
}
