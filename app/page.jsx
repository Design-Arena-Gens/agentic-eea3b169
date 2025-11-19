"use client";

import React from 'react';

function PhoneIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.77.63 2.6a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l.57-1.29a2 2 0 0 1 2.11-.45c.83.3 1.7.51 2.6.63A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

function MailIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/>
      <path d="m22 6-10 7L2 6"/>
    </svg>
  );
}

function LocationIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function LinkIcon(props) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M10 13a5 5 0 0 1 7 7l-3 3a5 5 0 0 1-7-7"/>
      <path d="M14 11a5 5 0 0 1-7-7l3-3a5 5 0 0 1 7 7"/>
    </svg>
  );
}

function Divider() {
  return <hr className="divider" />;
}

function Section({ title, children }) {
  return (
    <section className="section">
      <h2 className="sectionTitle">{title}</h2>
      <Divider />
      <div className="sectionBody">{children}</div>
    </section>
  );
}

const resumeData = {
  fullName: 'Jordan Taylor',
  title: 'Product Designer & Frontend Developer',
  contact: {
    phone: '+1 (555) 123-4567',
    email: 'jordan.taylor@example.com',
    location: 'San Francisco, CA',
    website: 'https://jordantaylor.dev',
    linkedin: 'linkedin.com/in/jordantaylor'
  },
  summary:
    'Human-centered designer and frontend developer with 6+ years building accessible, performant web experiences. Blends qualitative research with data-driven iteration to ship simple, lovable products. Passionate about systems thinking, elegant UI, and end-to-end craft from pixels to production.',
  education: [
    { school: 'University of California, Berkeley', degree: 'B.S. Cognitive Science', years: '2014 ? 2018' },
    { school: 'Designlab', degree: 'UX Academy (Certificate)', years: '2019' }
  ],
  experience: [
    {
      role: 'Senior Product Designer',
      company: 'Acme SaaS',
      years: '2022 ? Present',
      bullets: [
        'Led redesign of analytics suite, improving task success by 28% and NPS by +11.',
        'Built design system components in React, reducing UI defects by 37%.',
        'Partnered with PM/ENG to ship onboarding flow that increased activation +15%.',
      ],
    },
    {
      role: 'Frontend Engineer',
      company: 'Nimbus Labs',
      years: '2020 ? 2022',
      bullets: [
        'Implemented SPA architecture with accessibility-first patterns and semantic HTML.',
        'Optimized critical rendering path and assets for Lighthouse 95+ across surfaces.',
        'Developed testing utilities and visual regression suite to harden UI delivery.',
      ],
    },
    {
      role: 'Product Design Intern',
      company: 'Bluebird Health',
      years: '2018 ? 2019',
      bullets: [
        'Researched clinician workflows; simplified navigation cut time-on-task by 19%.',
        'Prototyped mobile-first dashboards and intake forms with real patient data.',
      ],
    },
  ],
  skills: {
    technical: ['HTML5', 'CSS3', 'Sass', 'JavaScript (ES2023)', 'TypeScript', 'React', 'Next.js', 'Node.js', 'REST', 'GraphQL', 'Jest', 'Playwright'],
    design: ['Figma', 'Design Systems', 'Interaction Design', 'Accessibility (WCAG 2.2)', 'Prototyping', 'User Research'],
    soft: ['Communication', 'Leadership', 'Mentorship', 'Systems Thinking', 'Collaboration']
  },
  certifications: [
    { name: 'Google UX Design Professional Certificate', org: 'Coursera', year: '2021' },
    { name: 'Web Accessibility Specialist (WAS)', org: 'IAAP', year: '2022' }
  ],
  portfolio: [
    {
      title: 'Insights Dashboard 2.0',
      role: 'Product Designer',
      tools: ['Figma', 'React', 'TypeScript', 'D3.js'],
      description: 'Reimagined analytics UX for SMB admins with modular cards and guided insights.',
      outcome: 'Increased weekly active usage +22% and reduced churn -9%.',
      link: 'https://example.com/insights'
    },
    {
      title: 'Design System ?Atlas?',
      role: 'Design Engineer',
      tools: ['Figma', 'Storybook', 'React', 'CSS Variables'],
      description: 'Built token-driven theming and accessible components across web properties.',
      outcome: 'Cut UI delivery time by 40% across 5 product teams.',
      link: 'https://example.com/atlas'
    }
  ]
};

function Chip({ children }) {
  return <span className="chip">{children}</span>;
}

export default function Page() {
  const { fullName, title, contact, summary, education, experience, skills, certifications, portfolio } = resumeData;
  return (
    <main className="page">
      <div className="toolbar no-print">
        <button className="btn" onClick={() => window.print()}>Download PDF</button>
      </div>

      <article className="sheet">
        <header className="header">
          <div>
            <h1 className="name">{fullName}</h1>
            <p className="role">{title}</p>
          </div>
          <div className="contacts">
            <div className="contactItem"><PhoneIcon /> <span>{contact.phone}</span></div>
            <div className="contactItem"><MailIcon /> <span>{contact.email}</span></div>
            <div className="contactItem"><LocationIcon /> <span>{contact.location}</span></div>
            <div className="contactItem"><LinkIcon /> <a href={contact.website} target="_blank" rel="noreferrer">{contact.website}</a></div>
            <div className="contactItem"><LinkIcon /> <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer">{contact.linkedin}</a></div>
          </div>
        </header>

        <Section title="Profile">
          <p className="summary">{summary}</p>
        </Section>

        <Section title="Education">
          <ul className="list tight">
            {education.map((e, idx) => (
              <li key={idx} className="rowSplit">
                <div>
                  <div className="emph">{e.school}</div>
                  <div className="muted">{e.degree}</div>
                </div>
                <div className="years">{e.years}</div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <ul className="list">
            {experience.map((x, idx) => (
              <li key={idx}>
                <div className="rowSplit">
                  <div>
                    <div className="emph">{x.role}</div>
                    <div className="muted">{x.company}</div>
                  </div>
                  <div className="years">{x.years}</div>
                </div>
                <ul className="bullets">
                  {x.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <div className="columns">
          <Section title="Skills">
            <div className="skillGroup">
              <div className="skillLabel">Technical</div>
              <div className="chips">{skills.technical.map((s, i) => <Chip key={i}>{s}</Chip>)}</div>
            </div>
            <div className="skillGroup">
              <div className="skillLabel">Design</div>
              <div className="chips">{skills.design.map((s, i) => <Chip key={i}>{s}</Chip>)}</div>
            </div>
            <div className="skillGroup">
              <div className="skillLabel">Soft</div>
              <div className="chips">{skills.soft.map((s, i) => <Chip key={i}>{s}</Chip>)}</div>
            </div>
          </Section>

          <Section title="Certificates & Training">
            <ul className="list tight">
              {certifications.map((c, i) => (
                <li key={i} className="rowSplit">
                  <div>
                    <div className="emph">{c.name}</div>
                    <div className="muted">{c.org}</div>
                  </div>
                  <div className="years">{c.year}</div>
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <Section title="Portfolio">
          <ul className="list">
            {portfolio.map((p, i) => (
              <li key={i}>
                <div className="rowSplit">
                  <div>
                    <div className="emph">{p.title}</div>
                    <div className="muted">{p.role} ? {p.tools.join(', ')}</div>
                  </div>
                  {p.link && (
                    <div className="years">
                      <a href={p.link} target="_blank" rel="noreferrer">View</a>
                    </div>
                  )}
                </div>
                <p className="muted" style={{ marginTop: 6 }}>{p.description}</p>
                <ul className="bullets">
                  <li>{p.outcome}</li>
                </ul>
              </li>
            ))}
          </ul>
        </Section>

        <footer className="footer">
          <span>Generated with Next.js ? Print to PDF</span>
        </footer>
      </article>
    </main>
  );
}
