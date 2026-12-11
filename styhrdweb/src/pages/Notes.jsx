import React, { useEffect, useRef, useState } from 'react';
import '../styles/notes.css';
import { articles } from '../data/notes';
import { NotFound } from './NotFound';

const readingTime = article => Math.max(1, Math.ceil([...article.intro, ...article.sections.flatMap(s => s.paragraphs)].join(' ').split(/\s+/).length / 220));
const dateLabel = date => new Date(date + 'T12:00:00Z').toLocaleDateString('en-US', {year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
function Article({article}) {
  const content = useRef(null);
  const [progress,setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const rect = content.current?.getBoundingClientRect();
      if (rect) setProgress(Math.max(0,Math.min(100, (window.innerHeight - rect.top) / Math.max(1,rect.height) * 100)));
    };
    update(); window.addEventListener('scroll',update,{passive:true}); window.addEventListener('resize',update);
    return () => {window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[]);
  const jump = id => { const target = document.getElementById(id); if(target){target.focus({preventScroll:true});target.scrollIntoView({block:'start'});} };
  return <article className="notes-article">
    <div className="notes-progress" aria-hidden="true"><i style={{width:`${progress}%`}}/></div>
    <a className="notes-back" href="/notes">← All notes</a>
    <header className="notes-article-head"><p className="teal-eyebrow">NOTES / {article.category}</p><h1>{article.title}</h1><p className="notes-deck">{article.description}</p><div className="notes-meta"><strong>{article.author}</strong><time dateTime={article.date}>{dateLabel(article.date)}</time><span>{readingTime(article)} min read</span></div></header>
    <div className="notes-reading-layout"><aside className="notes-toc" aria-label="In this article"><p className="teal-eyebrow">In this article</p><ol>{article.sections.map(s=><li key={s.id}><button type="button" onClick={()=>jump(s.id)}>{s.title}</button></li>)}</ol></aside>
      <div className="notes-prose" ref={content}>{article.intro.map((p,i)=><p key={i}>{p}</p>)}{article.sections.map((s,i)=><section key={s.id} id={s.id} tabIndex={-1}><p className="teal-eyebrow">{String(i+1).padStart(2,'0')} / {i===article.sections.length-1?'Reflection':'Systems & operations'}</p><h2>{s.title}</h2>{s.paragraphs.map((p,j)=><p key={j}>{p}</p>)}</section>)}</div>
    </div><div className="notes-end"><a href="/notes">← Back to notes</a><a href="/contact">Get in touch</a></div>
  </article>;
}
export function Blog({path}) {
  if(path && path.startsWith('/notes/')) {const article=articles.find(a=>a.path===path);return article?<Article article={article}/>:<NotFound/>;}
  return <div className="notes-index"><header><p className="teal-eyebrow">PORTFOLIO / NOTES</p><h1>Notes.</h1><p>Reflections on technology, business systems and things I’m learning along the way.</p></header><div className="notes-list">{articles.map(article=><a className="notes-entry" href={article.path} key={article.path}><div className="notes-meta"><span>{article.category}</span><time dateTime={article.date}>{dateLabel(article.date)}</time><span>{readingTime(article)} min read</span></div><h2>{article.title}</h2><p>{article.description}</p><span className="notes-read">Read article →</span></a>)}</div></div>;
}
