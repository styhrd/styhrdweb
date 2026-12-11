import React from 'react';
import { Tags } from './Tags';
import { Icon } from './Icon';
import { link } from '../config/site';

export function CareerStage({role}){return <article className="exp-stage"><p className="exp-date">{role.date}{role.current&&<span className="exp-active">Current role</span>}</p><h3>{role.title}</h3><p>{role.overview}</p>{role.metrics&&<div className="exp-role-metrics">{role.metrics.map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>}<h4>{role.heading}</h4><ul className="exp-achievements">{role.achievements.map(([title,description])=><li key={title}><strong>{title}</strong><span>{description}</span></li>)}</ul><h4>Core competencies</h4><Tags items={role.skills}/>{role.milestone&&<div className="exp-milestone"><Icon name="chart"/><div><strong>Career milestone</strong><p>{role.milestone}</p></div></div>}{role.links&&<div className="exp-role-links">{role.links.map(([id,label])=><a key={id} href={link('/projects/'+id)}>{label} ↗</a>)}</div>}</article>}
