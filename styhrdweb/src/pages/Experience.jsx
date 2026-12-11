import React from 'react';
import { careerGroups, experienceAreas } from '../data/experience';
import { CareerStage } from '../components/CareerStage';
import { Icon } from '../components/Icon';
import { link, resume } from '../config/site';
import { projects } from '../data/projects';
import { Tags } from '../components/Tags';

export function Experience(){return <div className="exp-page">
  <section className="exp-section exp-journey-first"><p className="teal-eyebrow">01 / Professional journey</p><h1>Career progression.</h1><p className="exp-journey-intro">A growing scope of responsibility, from building software to leading technology operations and business transformation.</p>{careerGroups.map(group=><div className="exp-company" key={group.company}><div className="exp-company-label"><span className="exp-company-mark">{group.mark}</span><div><h3>{group.company}</h3><p>{group.period}</p></div></div><div className="exp-track">{group.roles.map(role=><CareerStage key={role.title} role={role}/>)}</div></div>)}</section>
  <section className="exp-section"><p className="teal-eyebrow">02 / Scope of responsibility</p><h2>What I take ownership of.</h2><div className="exp-areas">{experienceAreas.map((area,i)=><article key={area.title}><div className="exp-area-top"><Icon name={area.icon}/><span>0{i+1}</span></div><h3>{area.title}</h3><p>{area.text}</p><ul>{area.points.map(point=><li key={point}>{point}</li>)}</ul>{area.project&&<a href={link('/projects/'+area.project)}>Related project ↗</a>}</article>)}</div></section>
  <section className="exp-section"><p className="teal-eyebrow">03 / Independent projects</p><h2>Beyond my professional roles.</h2><p className="exp-journey-intro">Independent and personal work, separate from my employment history.</p><div className="exp-contributions exp-independent">{[projects[0],projects[3]].map(p=><article key={p.id}><span>{p.type.toUpperCase()}</span><h3>{p.title}</h3><p>{p.id==='inventory'?'Independently delivered a system to modernize a 23-year-old business, covering requirements, development, migration, training and support.':p.summary}</p><Tags items={p.tags}/><a href={link('/projects/'+p.id)}>View project ↗</a></article>)}</div></section>
  <section className="exp-end"><div><p className="teal-eyebrow">04 / NEXT CHAPTER</p><h2>Ready for the next challenge.</h2><p>Open to opportunities in IT management, systems implementation and technology delivery.</p></div><div className="teal-actions"><a className="teal-primary" href="/contact">Get in touch ↗</a><a href={resume} download>Résumé ↓</a></div></section>
</div>}
