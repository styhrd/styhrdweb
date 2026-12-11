import React, { useEffect, useRef, useState } from 'react';
import './styles/portfolio.css';
import './styles/inventory.css';
import './styles/projects.css';
import './styles/collo.css';
import './styles/analytics.css';
import './styles/toolkit.css';
import './styles/experience.css';
import './styles/home.css';
import './styles/gastos-case-study.css';
import './styles/contact.css';
import './styles/notes.css';
import { route, normalizeLocation } from './config/site';
import { applySEO } from './config/seo';
import { Home } from './pages/Home';
import { Experience } from './pages/Experience';
import { Projects } from './pages/Projects';
import { Stack } from './pages/Toolkit';
import { Blog } from './pages/Notes';
import { Credentials } from './pages/Credentials';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { TopNav } from './components/TopNav';

export default function App(){const [path,setPath]=useState(route);const [open,setOpen]=useState(false);const main=useRef(null);useEffect(()=>{const change=()=>{normalizeLocation();setPath(route());setOpen(false);window.scrollTo(0,0);};normalizeLocation();const navigate=e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const anchor=e.target.closest?.('a[href]');if(!anchor||anchor.hasAttribute('download')||anchor.target||!anchor.getAttribute('href').startsWith('/')||anchor.getAttribute('href').startsWith('//'))return;const url=new URL(anchor.href);if(url.origin!==window.location.origin||!applySEO.isPage(url.pathname))return;e.preventDefault();if(url.pathname+url.search+url.hash!==window.location.pathname+window.location.search+window.location.hash)window.history.pushState(null,'',url.pathname+url.search+url.hash);change();};document.addEventListener('click',navigate);window.addEventListener('popstate',change);window.addEventListener('hashchange',change);return()=>{document.removeEventListener('click',navigate);window.removeEventListener('popstate',change);window.removeEventListener('hashchange',change);};},[]);useEffect(()=>{applySEO(path);},[path]);useEffect(()=>{const key=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[]);let page=path==='/'?<Home/>:path==='/experience'?<Experience/>:path==='/projects'||path.startsWith('/projects/')?<Projects path={path}/>:path==='/stack'?<Stack/>:(path==='/blog'||path==='/notes'||path.startsWith('/notes/'))?<Blog path={path}/>:path==='/credentials'?<Credentials/>:path==='/contact'?<Contact/>:<NotFound/>;return <div id="mc-editorial" className="mp-site"><a className="mp-skip" href="#mp-main" onClick={e=>{e.preventDefault();main.current?.focus()}}>Skip to content</a><TopNav path={path} open={open} setOpen={setOpen}/><main id="mp-main" tabIndex={-1} ref={main} className="mp-main"><div className="mp-content" key={path}>{page}<footer className="mp-footer">Miguel Caparas <span>Systems / People / Progress</span></footer></div></main></div>}
