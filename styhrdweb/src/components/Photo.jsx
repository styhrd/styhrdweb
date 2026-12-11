import React, { useState } from 'react';
import { base } from '../config/site';

export function Photo(){ const [failed,setFailed]=useState(false); return <div className="mp-photo">{failed ? <span>MC</span> : <img src={`${base}/assets/profile.png`} alt="Miguel Caparas" onError={()=>setFailed(true)}/>}</div>; }
