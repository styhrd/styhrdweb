import React from 'react';

export function Heading({title,children}){return <header className="mp-heading"><p className="mp-kicker">PORTFOLIO / {title.toUpperCase()}</p><h1>{title}</h1><p>{children}</p></header>}
