import React from 'react';
import { projects } from '../data/projects';
import { NotFound } from './NotFound';
import { Heading } from '../components/Heading';
import { ProjectCards } from '../components/ProjectCards';
import { InventoryCase } from '../projects/InventoryCase';
import { ColloCase } from '../projects/ColloCase';
import { AnalyticsCase } from '../projects/AnalyticsCase';
import { Gastos } from '../projects/Gastos';
import { Tags } from '../components/Tags';
import { Section } from '../components/Section';

export function Projects({path}){const id=path.split('/')[2];const p=projects.find(x=>x.id===id);if(id&&!p)return <NotFound/>;if(!p)return <><Heading title="Projects">Systems I have built, implementations I have delivered, and ideas put into practice.</Heading><ProjectCards items={projects}/></>;if(p.id==='bosing')return <InventoryCase/>;if(p.id==='collo')return <ColloCase/>;if(p.id==='analytics')return <AnalyticsCase/>;if(p.id==='gastos')return <Gastos/>;return <><a className="mp-back" href="/projects">← All projects</a><Heading title={p.title}>{p.summary}</Heading><Tags items={p.tags}/><Section title="My contribution"><ul className="mp-detail-list">{p.details.map(d=><li key={d}>{d}</li>)}</ul></Section></>}
