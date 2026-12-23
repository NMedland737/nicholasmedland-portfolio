/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from 'next';
import SiteHeader from '../site-header';
import './resume.css';

export const metadata: Metadata = {
  title: 'Resume | Nicholas Medland',
  description: 'Professional experience and downloadable resume for Nicholas Medland.',
  alternates: { canonical: '/resume' },
  openGraph: {
    title: 'Resume | Nicholas Medland',
    description: 'Professional experience and downloadable resume for Nicholas Medland.',
    images: [],
  },
  twitter: {
    card: 'summary',
    title: 'Resume | Nicholas Medland',
    description: 'Professional experience and downloadable resume for Nicholas Medland.',
    images: [],
  },
};

// Keep the public filename stable for bookmarks. Refresh the version when the PDF changes.
const resumeUrl = '/Nicholas-Medland-Resume.pdf?v=10385a7b';

const experience = [
  {
    dates: 'Feb 2026 — Present',
    role: 'Designer & Fabricator',
    place: 'Freelance',
    description: 'Design and manufacture fitted containers, holders, organizers, and other parts for hospitality spaces. I take each job from site measurements and CAD through printed prototypes and final installation.',
    tags: ['Client collaboration', 'Autodesk Fusion', '3D printing', 'Iteration'],
  },
  {
    dates: 'Oct 2026',
    role: 'Supervisory Voting Officer',
    place: 'Elections BC · Provincial Election',
    description: 'Supervised a team of 18 election officials at a provincial voting place. Staying visible and approachable, giving clear direction, and encouraging staff to raise concerns allowed me to catch mistakes early and resolve issues before they affected voting operations.',
    tags: ['Team leadership', 'Clear communication', 'Issue resolution', 'Election operations'],
  },
  {
    dates: 'Aug 2023 — Oct 2026',
    role: 'Premium Server & Bartender',
    place: 'Canucks Sports & Entertainment · Rogers Arena, Vancouver, BC',
    description: 'Provided fine-dining table and bar service in Rogers Arena’s most exclusive dining space, serving executives, VIPs, ownership, and other high-profile guests. The role required discretion, consistency, and close attention to detail.',
    tags: ['Fine dining', 'VIP hospitality', 'Discretion', 'High-pressure service'],
  },
  {
    dates: 'Jun — Aug 2026',
    role: 'Server & Bartender',
    place: 'Private Events & Weddings · Vancouver, BC',
    description: 'Provided table and bar service at private events and weddings, helping with setup, service, guest requests, and close-down.',
    tags: ['Event service', 'Guest experience', 'Teamwork'],
  },
  {
    dates: 'Jun 2024 — Aug 2025',
    role: 'Technician',
    place: 'Lang’s Venture Inc · Langley, BC',
    description: 'Installed, troubleshot, and maintained lottery equipment for retailers, providing technical support and diagnostics when systems went down.',
    tags: ['Troubleshooting', 'Installation', 'Technical support'],
  },
  {
    dates: 'Feb 2025',
    role: 'Alternate Presiding Election Official',
    place: 'City of Coquitlam · Coquitlam, BC',
    description: 'Helped prepare the voting place, assist voters, issue ballots, and complete the required counting and documentation procedures.',
    tags: ['Election operations', 'Procedure compliance', 'Public service'],
  },
  {
    dates: 'Sep — Nov 2024',
    role: 'Election Equipment Officer',
    place: 'Elections BC · Coquitlam, BC',
    description: 'Programmed and tested voting machines and office systems, set up election offices, and coordinated equipment for an election serving 23,116 voters.',
    tags: ['Equipment testing', 'Logistics', 'Operational reliability'],
  },
  {
    dates: 'Jan 2022 — Aug 2023',
    role: 'Cashier',
    place: 'Independent Grocers · Surrey, BC',
    description: 'Processed transactions, answered customer questions, and kept the checkout area organized during busy periods.',
    tags: ['Customer service', 'Point-of-sale', 'Accuracy'],
  },
  {
    dates: 'Sep 2022',
    role: 'Information Officer',
    place: 'City of Surrey · Surrey, BC',
    description: 'Answered voter questions, directed line flow, and helped keep the voting process orderly and accessible.',
    tags: ['Voter assistance', 'Public service', 'Crowd flow'],
  },
  {
    dates: 'Oct 2015 — Jan 2022',
    role: 'Background Actor',
    place: 'Hollywood North · Surrey, BC',
    description: 'Worked on film and television productions, following direction, maintaining continuity, and adapting to long, changing schedules.',
    tags: ['Reliability', 'Adaptability', 'On-set professionalism'],
  },
  {
    dates: 'Sep — Dec 2021',
    role: 'Seasonal Sales Associate',
    place: 'Best Buy Canada · Langley, BC',
    description: 'Helped customers compare technology products and accessories and supported a busy retail floor during the holiday season.',
    tags: ['Product knowledge', 'Customer service', 'Retail operations'],
  },
];

export default function ResumePage() {
  return (
    <main>
      <SiteHeader current="resume" />
      <section className="subpage-hero shell">
        <p className="eyebrow">Experience</p>
        <div className="subpage-title-row">
          <div>
            <h1>Work, so far.</h1>
            <p>I’ve worked in technical service, fabrication, hospitality, events, and public operations. It is not a perfectly straight line, but every job has made me better at solving problems and working with people.</p>
          </div>
          <a className="button download-button" href={resumeUrl} download>Download one-page résumé</a>
        </div>
      </section>
      <section className="resume-list shell">
        {experience.map((item) => (
          <article key={item.role}>
            <time>{item.dates}</time>
            <div className="resume-entry">
              <h2>{item.role}</h2>
              <p className="resume-place">{item.place}</p>
              <p>{item.description}</p>
              <ul className="tags" aria-label="Skills">
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </section>
      <footer>
        <div className="shell footer-grid">
          <h2>Short version</h2>
          <div>
            <a href={resumeUrl} download>Download résumé</a>
            <a href="/#work">Return to projects</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
