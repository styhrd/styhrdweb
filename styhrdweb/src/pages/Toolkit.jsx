import React from 'react';
import { Heading } from '../components/Heading';
import { Icon } from '../components/Icon';
import { Tags } from '../components/Tags';

export function Stack(){
 const groups=[['IT & operations','server',['IT management','Procurement & budgeting','Vendor management','Google Workspace']],['Systems & delivery','workflow',['Requirements gathering','Due diligence','Data migration','Project implementation','Scrum']],['Development','code',['React','Next.js','Node.js','Prisma','Supabase','PostgreSQL']],['Analytics & AI','chart',['Excel','Google Sheets','AI-assisted data cleaning','Reporting & forecasting']]];
 const topics=[['01','Generative AI fundamentals','Understanding language models, prompting and their limitations.'],['02','AI applications & automation','Exploring how AI can support repeatable business workflows.'],['03','AI-assisted development','Exploring practical ways to integrate AI into software and business solutions.']];
 return <article className="toolkit-page"><Heading title="Toolkit">The tools I use, the capabilities I bring, and what I am learning next.</Heading>
 <section className="tk-learning"><div className="tk-learning-intro"><p className="tk-label"><span className="tk-dot"/> Currently learning</p><Icon name="ai"/><h2>Exploring<br/>generative AI<span>.</span></h2><p>Building on my experience with AI-assisted analytics and reporting, I am learning how generative AI can be applied to real business and technology problems.</p></div><div className="tk-topics"><p className="tk-label">Areas of exploration</p>{topics.map(([n,t,d])=><div className="tk-topic" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></div>)}</div></section>
 <section className="tk-applied"><div><p className="tk-label">Already applying</p><h2>AI in everyday work.</h2></div><div><p>Using AI to support data preparation, automated cleaning, analytics and reporting for executive management and operations, with data accuracy and business relevance as priorities.</p><Tags items={['Data preparation','AI-assisted analytics','Executive reporting']}/></div></section>
 <section className="tk-skills"><p className="tk-label">Practical experience</p><h2>My everyday toolkit.</h2><div className="tk-grid">{groups.map(([title,icon,items])=><section key={title}><h3><Icon name={icon}/>{title}</h3><Tags items={items}/></section>)}</div></section></article>;
}
