import React, { useEffect, useRef, useState } from 'react';
import { email, linkedin, resume } from '../config/site';
import { Icon } from '../components/Icon';

export function Contact(){
  const address=email.replace(/^mailto:/,'');
  const [copyStatus,setCopyStatus]=useState('');
  const timer=useRef(null);
  useEffect(()=>()=>window.clearTimeout(timer.current),[]);
  async function copyEmail(){
    window.clearTimeout(timer.current);
    try {
      if(!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(address);
      setCopyStatus('Copied!');
    } catch {
      setCopyStatus('Copy unavailable. Select the email address to copy it.');
    }
    timer.current=window.setTimeout(()=>setCopyStatus(''),3500);
  }
  return <section className="contact-page" aria-labelledby="contact-title">
    <div className="contact-intro">
      <p className="contact-kicker">PORTFOLIO / CONTACT</p>
      <p className="contact-availability"><i aria-hidden="true"/> Open to opportunities</p>
      <h1 id="contact-title">Let’s build something <span>meaningful.</span></h1>
      <p className="contact-lead">Interested in working together, discussing a professional opportunity, or exploring how technology can solve a business problem? I’d love to hear from you.</p>
    </div>
    <div className="contact-grid">
      <article className="contact-email-panel">
        <div className="contact-icon"><Icon name="contact"/></div>
        <p className="contact-kicker">GET IN TOUCH</p>
        <h2>Start a conversation.</h2>
        <p>For career opportunities, business systems projects and professional collaborations.</p>
        <a className="contact-address" href={email}>{address}</a>
        <div className="contact-actions">
          <a className="contact-primary" href={email}>Send email</a>
          <button type="button" onClick={copyEmail}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>{copyStatus==='Copied!'?'Copied!':'Copy email'}</button>
        </div>
        <p className="contact-feedback" role="status">{copyStatus}</p>
      </article>
      <div className="contact-secondary">
        <a className="contact-channel" href={linkedin} target="_blank" rel="noopener noreferrer"><div className="contact-channel-icon" aria-hidden="true">in</div><div><h2>LinkedIn</h2><p>Connect with me professionally.</p><span>View profile</span></div></a>
        <a className="contact-channel" href={resume} download><div className="contact-channel-icon"><Icon name="blog"/></div><div><h2>Résumé</h2><p>Explore my professional background and experience.</p><span>Download résumé</span></div></a>
      </div>
    </div>
    <div className="contact-location"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Based in the Philippines</span></div>
  </section>;
}
