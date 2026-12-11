import React from 'react';
import { link } from '../config/site';

export function Section({title,to,children}){return <section className="mp-section"><div className="mp-section-head"><h2>{title}</h2>{to&&<a href={link(to)}>View all</a>}</div>{children}</section>}
