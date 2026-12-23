'use client';
/* eslint-disable @next/next/no-html-link-for-pages */

import { useState } from 'react';
import { categories, projects } from './projects/data';
import Preview from './projects/preview';
import ProjectCard from './projects/project-card';
import SiteHeader from './site-header';
import './home.css';
import './projects/cards.css';
import './projects/media.css';

const filters = ['All', ...categories] as const;
type Filter = typeof filters[number];
const filterOptions = filters.map((name) => ({
  name,
  count: name === 'All' ? projects.length : projects.filter((item) => item.category === name).length,
}));

export default function Home() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = filter === 'All' ? projects : projects.filter((item) => item.category === filter);

  // A visitor may return to the photos after filtering a featured project out.
  function reveal(id: string) {
    if (!visible.some((item) => item.id === id)) setFilter('All');
  }

  return (
    <main id="top">
      <SiteHeader />
      <section className="hero shell">
        <div className="hero-copy">
          <h1>Hi, I’m <span>Nicholas.</span></h1>
          <p className="hero-intro">I’m studying electronics engineering at SFU. I like taking an idea, building a first version, and working through the problems until it does what I had in mind. That usually means some mix of electronics, mechanical design, and software.</p>
          <div className="hero-actions">
            <a className="button" href="#work">See what I’ve made</a>
            <a className="text-link" href="/resume">View my résumé</a>
          </div>
          <p className="hero-now"><strong>Interested in</strong> how interactive technology can make ordinary things more memorable and useful.</p>
        </div>
        <div className="hero-scene">
          <div className="cutting-mat" aria-hidden="true"><div className="mat-grid" /></div>
          <a className="print gallery-print" href="#shooting-gallery" onClick={(event) => reveal(event.currentTarget.hash.slice(1))}>
            <Preview src="/projects/shooting-gallery/gallery.webp" alt="" sizes="(max-width: 752px) 78vw, min(40vw, 480px)" loading="eager" priority />
            <span>Infrared shooting gallery</span>
          </a>
          <a className="print trophy-print" href="#fifa-trophy" onClick={(event) => reveal(event.currentTarget.hash.slice(1))}>
            <Preview src="/projects/trophy/final.jpeg" alt="" sizes="(max-width: 752px) 39vw, min(20vw, 235px)" loading="eager" />
            <span>FIFA trophy centrepiece</span>
          </a>
        </div>
      </section>

      <section className="work shell" id="work" aria-labelledby="projects-title">
        <div className="work-heading">
          <h2 id="projects-title">Things I’ve made.</h2>
          <div className="filters" role="group" aria-label="Project categories">
            {filterOptions.map(({ name, count }) => (
              <button
                key={name}
                aria-pressed={filter === name}
                onClick={() => setFilter(name)}
              >
                {name} <span>{count}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{visible.length} projects shown</p>
        <div className="project-list">
          {visible.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </section>

      <footer id="contact">
        <div className="shell footer-grid">
          <h2>Want to talk?</h2>
          <div>
            <p>If you’re hiring for an electronics, prototyping, or hands-on technical role, I’d be happy to hear from you.</p>
            <a href="mailto:npm3@sfu.ca">npm3@sfu.ca</a>
            <a href="/resume">View my résumé</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
