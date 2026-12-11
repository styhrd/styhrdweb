import React, { useEffect, useRef } from 'react';
import { base } from '../config/site';

export function Gastos() {
  const showcaseRef = useRef(null);
  const imageBase = `${base}/assets/gastos`;
  const featuredScreens = [
    { file: "overview.png", title: "Overview", description: "Balances, spending, and upcoming bills in one view." },
    { file: "budget.png", title: "Budget & savings", description: "Monthly spending targets and savings allocations." },
    { file: "quick-add.png", title: "Quick Add", description: "Record expenses, income, transfers, and savings." },
  ];
  const extraScreens = [
    { file: "transactions.png", title: "Transactions", description: "Filter activity by period, type, account, and category." },
    { file: "accounts.png", title: "Accounts", description: "Track cash, savings, credit cards, and debt." },
    { file: "category-budgets.png", title: "Category budgets", description: "Compare spending with each category’s monthly target." },
  ];

  useEffect(() => {
    const section = showcaseRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!section || motion.matches || !("IntersectionObserver" in window)) return;

    const animations = [];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        if (motion.matches || typeof entry.target.animate !== "function") return;
        animations.push(entry.target.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 500,
            delay: Number(entry.target.dataset.gastosReveal || 0) * 80,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          }
        ));
      });
    }, { threshold: 0.1 });

    section.querySelectorAll("[data-gastos-reveal]").forEach((element) => observer.observe(element));
    const stopMotion = () => {
      if (!motion.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
    motion.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      motion.removeEventListener("change", stopMotion);
    };
  }, []);

  const renderScreen = (screen, index) => (
    <figure className="mc-gastos-screen" key={screen.file} data-gastos-reveal={index}>
      <a
        className="mc-gastos-screen-link"
        href={`${imageBase}/${screen.file}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View Gastos ${screen.title} screenshot at full size (opens in a new tab)`}
      >
        <img
          src={`${imageBase}/${screen.file}`}
          alt={`Gastos ${screen.title} screen`}
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption>
        <h4>{screen.title}</h4>
        <p>{screen.description}</p>
      </figcaption>
    </figure>
  );

  const features = [
    ["01", "Cash flow & accounts", "Track income, expenses, transfers and balances across accounts without treating internal transfers as spending."],
    ["02", "Monthly budget planning", "Separate recurring category budgets from temporary allocations and track remaining spending capacity."],
    ["03", "Savings & available funds", "Set money aside for savings and distinguish reserved funds from cash available for spending."],
    ["04", "Credit cards & installments", "Track statement obligations, installment schedules and upcoming payments alongside monthly budgets."],
    ["05", "Shared expenses", "Split purchases, track outstanding reimbursements and record repayments without duplicating expenses."],
    ["06", "Recurring commitments", "Keep recurring bills and planned expenses visible when deciding how much money is available."]
  ];
  return (
    <section ref={showcaseRef} className="gcs" aria-labelledby="gcs-title">
      <a className="mp-back" href="/projects">← All projects</a>
      <header className="gcs-hero" data-gastos-reveal="0">
        <div>
          <p className="teal-eyebrow">PROJECT / PERSONAL FINANCE</p>
          <h1 id="gcs-title">Gastos</h1>
          <h2>Know what you can actually spend.</h2>
          <p>A mobile-first personal finance application I designed and built to connect everyday spending, savings, budgets and future financial commitments.</p>
          <div className="gcs-status"><i/> Deployed · In personal use</div>
        </div>
        <div className="gcs-hero-screen">{renderScreen(featuredScreens[0],0)}</div>
      </header>
      <dl className="gcs-meta">
        <div><dt>My role</dt><dd>Product design & full-stack development</dd></div>
        <div><dt>Project type</dt><dd>Independent / Personal</dd></div>
        <div><dt>Approach</dt><dd>Mobile-first · Iterative development</dd></div>
      </dl>
      <section className="gcs-section gcs-story" data-gastos-reveal="0">
        <div><p className="teal-eyebrow">01 / THE PROBLEM</p><h2>A balance is not a budget.</h2><p>Money in an account is not necessarily money available to spend. Savings, credit card obligations, monthly budgets and upcoming bills all compete for the same funds.</p></div>
        <div><p className="teal-eyebrow">THE SOLUTION</p><h2>One connected financial picture.</h2><p>I built Gastos to bring these commitments together, making it easier to understand what is already reserved, what is owed and what remains available.</p></div>
      </section>
      <section className="gcs-section" data-gastos-reveal="0">
        <p className="teal-eyebrow">02 / PRODUCT CAPABILITIES</p><h2>Built around everyday decisions.</h2>
        <div className="gcs-features">{features.map(([n,title,description])=><article key={n}><span>{n}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
      </section>
      <section className="gcs-section" data-gastos-reveal="0">
        <p className="teal-eyebrow">03 / SYSTEM DESIGN</p><h2>More than an expense tracker.</h2>
        <div className="gcs-logic"><div><span>01</span><h3>Record</h3><p>Capture transactions and account activity.</p></div><div><span>02</span><h3>Allocate</h3><p>Reserve funds for budgets and savings.</p></div><div><span>03</span><h3>Account for debt</h3><p>Consider credit obligations and installments.</p></div><div><span>04</span><h3>Decide</h3><p>Review remaining funds before spending.</p></div></div>
        <p className="gcs-note">The design separates cash movement from spending, budget allocations and liabilities so that transfers and reimbursements are not mistaken for new expenses.</p>
      </section>
      <section className="gcs-section">
        <p className="teal-eyebrow">04 / PRODUCT WALKTHROUGH</p><h2>Inside the application.</h2><p>Open any screenshot to view it at full size.</p>
        <div className="gcs-gallery">{[...featuredScreens.slice(1),...extraScreens].map(renderScreen)}</div>
      </section>
      <section className="gcs-section gcs-story" data-gastos-reveal="0">
        <div><p className="teal-eyebrow">05 / MY CONTRIBUTION</p><h2>From idea to daily use.</h2><p>I owned the requirements, interface design, development, financial logic, deployment and ongoing refinements.</p></div>
        <div><p className="teal-eyebrow">WHAT I LEARNED</p><h2>Design for real behavior.</h2><p>Using the application myself helps me identify friction, refine transaction entry and improve the clarity of financial information over time.</p></div>
      </section>
      <div className="gcs-end"><a href="/projects">← Explore other projects</a><a href="/contact">Get in touch ↗</a></div>
    </section>
  );
}
