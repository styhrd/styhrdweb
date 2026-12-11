import React from 'react';
import { projectHighlights } from '../data/projects';
import { link } from '../config/site';
import { Icon } from './Icon';

export function ProjectCards({items}){
  return <div className="project-index">{items.map(p=>{
    const info=projectHighlights[p.id];
    return <a className="project-entry" href={link('/projects/'+p.id)} key={p.id}>
      <div className="project-entry-category"><Icon name={info.icon}/><span>{p.type}</span></div>
      <h2>{p.title}</h2>
      <p className="project-entry-summary">{info.hook}</p>
      <ul className="project-entry-highlights">{info.highlights.map(h=><li key={h}>{h}</li>)}</ul>
      <span className="project-entry-link">Explore project</span>
    </a>;
  })}</div>
}
