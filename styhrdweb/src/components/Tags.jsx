import React from 'react';

export function Tags({items}){return <div className="mp-tags">{items.map(t=><span key={t}>{t}</span>)}</div>}
