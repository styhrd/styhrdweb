import React from 'react';
import { projects } from '../data/projects';

const icons={home:'M3 10l9-7 9 7v10H3z M9 20v-7h6v7',experience:'M3 7h18v14H3z M8 7V3h8v4 M3 12h18',projects:'M3 6h7l2 3h9v12H3z',stack:'M12 3l9 5-9 5-9-5z M3 12l9 5 9-5 M3 16l9 5 9-5',blog:'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',credentials:'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M8 14l-2 7 6-3 6 3-2-7',contact:'M3 5h18v14H3z M3 6l9 7 9-7',server:'M3 3h18v7H3z M3 14h18v7H3z M6 6h1 M6 17h1',workflow:'M3 3h7v7H3z M14 14h7v7h-7z M10 6h7v8',chart:'M3 3v18h18 M6 15l5-5 4 3 6-7',code:'M8 6l-6 6 6 6 M16 6l6 6-6 6 M14 3l-4 18',ai:'M12 2l2 7 7 3-7 2-2 8-2-8-7-2 7-3z'};

export function Icon({name}){return <svg className="mc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>}
