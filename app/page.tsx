'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState, type ReactNode } from 'react';
import ModelViewer from './model-viewer';
import Pip, { PipMini, PipWalker } from './pip';
import SiteHeader from './site-header';

type Category = 'Personal' | 'Commissioned' | 'School';
type Media = {
  type: 'image' | 'video' | 'model' | 'note';
  src?: string;
  poster?: string;
  alt: string;
  caption: string;
  detail?: string;
  orientation?: 'portrait';
};
type Project = {
  id: string;
  title: string;
  category: Category;
  year: string;
  lede: string;
  description: string;
  tags: string[];
  challenge: string;
  learning: string;
  credits?: ReactNode;
  media: Media[];
  previewLayout?: 'portrait';
  pipNote?: string;
};
type LightboxState = {
  project: Project;
  mediaIndex: number;
};

const projects: Project[] = [
  {
    id: 'shooting-gallery',
    title: 'Infrared Shooting Gallery',
    category: 'School',
    year: '2026',
    lede: 'You’ve got a minute to outscore the person next to you. There are six targets, but you’ll have to wait for the coffin to open to find the last one.',
    description: 'I pitched the idea to my group in our embedded systems class at SFU. I designed and printed a twist-lock housing for each infrared receiver and LED ring, then adapted the mummies and jars to fit them. The wires run down the inside of the mummies’ legs.',
    tags: ['Fusion 360', '3D Printing', 'Infrared', 'Arduino', 'BeagleY-AI'],
    challenge: 'For a while, we had a third player. The elevator was setting off our targets. We gave each gun its own infrared code so the game could tell who hit what and ignore everything else.',
    learning: 'Once you’ve wrapped a mummy, the last thing you want to do is unwrap it to fix a wire. I tried a snap-in mount that didn’t work out, then went back to my original twist lock and added a flexible gasket. Now I can pull the target out with a 30° turn.',
    credits: (
      <div className="project-credits">
        <h4>My teammates</h4>
        <dl>
          <div><dt>Maximus Darby</dt><dd>Game code</dd></div>
          <div><dt>Gursharan Brar</dt><dd>Coffin</dd></div>
          <div><dt>Haider Mustafa</dt><dd>Helped paint the set</dd></div>
          <div><dt>Ajay Unnikrishnan</dt><dd>Infrared gun</dd></div>
        </dl>
        <h4>Original models on MakerWorld</h4>
        <dl>
          <div><dt>@kerem67</dt><dd>Scorpion</dd></div>
          <div><dt>@FreddyMakes</dt><dd>Canopic jars</dd></div>
          <div><dt>@sorgioM</dt><dd>Mummy</dd></div>
        </dl>
        <h4>Music</h4>
        <p><a href="https://pixabay.com/music/world-cinematic-egypt-music-387089/">Cinematic Egypt Music</a> by Tunetank on Pixabay</p>
        <p><a href="https://freesound.org/people/humanoide9000/sounds/466133/">Victory Fanfare</a> by humanoide9000 on Freesound, mixed down to mono (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>)</p>
      </div>
    ),
    media: [
      { type: 'image', src: '/projects/shooting-gallery/gallery.webp', alt: 'Two wrapped mummies, three canopic jars and a gold coffin above the touchscreen scoreboard', caption: 'The finished gallery' },
      { type: 'video', src: '/projects/shooting-gallery/demo.mp4', poster: '/projects/shooting-gallery/demo-poster.jpg', alt: 'A player hits the illuminated targets as the coffin opens', caption: 'Playing the game' },
      { type: 'video', src: '/projects/shooting-gallery/two-player.mp4', poster: '/projects/shooting-gallery/two-player-poster.jpg', alt: 'Two players competing side by side for a full round', caption: 'Two-player round' },
      { type: 'model', src: '/projects/shooting-gallery/target.glb', alt: 'Rotatable model of the assembled twist-lock target housing', caption: '3D target housing' },
      { type: 'image', src: '/projects/shooting-gallery/target.webp', alt: 'Infrared receiver inside the printed gold target, with four wires coming out beneath it', caption: 'Wired target', orientation: 'portrait' },
      { type: 'image', src: '/projects/shooting-gallery/mummy-left.webp', alt: 'Illuminated target fitted into a mummy’s chest between two jars', caption: 'Fitted into the chest', orientation: 'portrait' },
      { type: 'image', src: '/projects/shooting-gallery/exploded.webp', alt: 'Exploded view of the housing, diffuser, LED ring, infrared receiver and socket', caption: 'Inside the target' },
      { type: 'image', src: '/projects/shooting-gallery/controller.webp', alt: 'The Arduino Nano, trigger switch and battery inside the open infrared gun', caption: 'Inside the infrared gun' },
      { type: 'model', src: '/projects/shooting-gallery/target-exploded.glb', alt: 'Separated parts of the target assembly in 3D, from the front bezel to the rear socket', caption: 'Exploded target' },
      { type: 'image', src: '/projects/shooting-gallery/coffin-open.webp', alt: 'The sixth target lit up inside the open coffin', caption: 'The hidden target' },
      { type: 'video', src: '/projects/shooting-gallery/coffin.mp4', poster: '/projects/shooting-gallery/coffin-poster.jpg', alt: 'A player aiming at the centre target as the motorized door opens and closes', caption: 'Coffin in motion' },
      { type: 'image', src: '/projects/shooting-gallery/menu.webp', alt: 'Tomb Raider touchscreen menu with four game modes', caption: 'Choosing a game mode' },
      { type: 'image', src: '/projects/shooting-gallery/gameplay.webp', alt: 'Countdown timer and live scores for both players', caption: 'Live scoreboard' },
      { type: 'video', src: '/projects/shooting-gallery/round.mp4', poster: '/projects/shooting-gallery/round-poster.jpg', alt: 'Close view of the rings changing colour as different targets become active', caption: 'Target sequence' },
      { type: 'image', src: '/projects/shooting-gallery/results.webp', alt: 'Final scores and the number of hits on each target', caption: 'Round results' },
    ],
  },
  {
    id: 'todo-printer',
    title: 'To-Do List Printer',
    category: 'Personal',
    year: '2026',
    lede: 'I can swipe away a reminder on my phone without even reading it. That’s a bit harder to do with a receipt.',
    description: 'I made an iPhone Shortcut that sends a task to a private queue on this website. An ESP32-S3 on my desk picks it up and prints it on an Epson receipt printer. I can be halfway across town and have a little pile of things to do waiting for me when I get home.',
    tags: ['ESP32-S3', 'C', 'USB', 'ESC/POS', 'Cloudflare Workers', 'Apple Shortcuts'],
    challenge: 'What happens if the Wi-Fi drops after the ticket prints but before the website hears back? I gave each task an ID and had the ESP32 keep a record of what it had printed, so it wouldn’t print the same task again when it reconnected.',
    learning: 'Sending the last byte over USB didn’t mean the printer had finished. I added a paper status check after the cut command. Now the ESP32 waits for the printer to answer before it tells the website the job is done.',
    media: [
      { type: 'video', src: '/projects/todo-printer/demo.mp4', poster: '/projects/todo-printer/demo-poster.jpg', alt: 'Typing a task on an iPhone and watching it print as a paper ticket', caption: 'From my phone to my desk' },
      { type: 'image', src: '/projects/todo-printer/printer.webp', alt: 'Epson receipt printer on a desk beside a spike holding printed tasks', caption: 'The printer and my to-do pile' },
    ],
  },
  {
    id: 'card-shuffler',
    title: 'Automated Card Shuffler',
    category: 'School',
    year: '2025',
    lede: 'A working card shuffler built around one deceptively hard problem: getting the rollers to launch exactly one card into the same place every time.',
    description: 'I designed the mechanism, printed and revised the parts, then wired an Arduino, motors, sensors, buttons, and a remote. The cards found several new ways to jam along the way.',
    tags: ['Arduino', 'Electronics', 'CAD', '3D Printing', 'Prototyping'],
    challenge: 'Moving the cards was easy. Getting the rollers to feed and launch exactly one card at a time, with enough consistency for the rest of the mechanism to work, was the real challenge.',
    learning: 'Small changes to roller spacing and timing mattered more than big redesigns. Build, test, adjust, repeat.',
    pipNote: 'The cards were the least predictable part of the machine.',
    media: [
      { type: 'image', src: '/projects/card-shuffler/assembled.png', alt: 'Assembled automated card shuffler prototype', caption: 'Working prototype' },
      { type: 'image', src: '/projects/card-shuffler/system-diagram.jpeg', alt: 'Card shuffler electronics and control system diagram', caption: 'System design' },
      { type: 'video', src: '/projects/card-shuffler/demo.m4v', poster: '/projects/card-shuffler/video-poster.png', alt: 'Card shuffler prototype demonstration', caption: 'Prototype in motion' },
    ],
  },
  {
    id: 'elevator-control',
    title: 'VHDL Elevator Control System',
    category: 'School',
    year: '2025',
    lede: 'A four-floor elevator controller written in VHDL and run on a DE10-Standard FPGA board.',
    description: 'Working with a partner, I built the top-level design, request scheduler, and seven-state controller. The finished system could queue one request per floor, keep serving floors in its current direction before turning around, and handle soft resets, hard resets, and an emergency stop.',
    tags: ['VHDL', 'FPGA', 'Finite State Machines', 'Digital Logic', 'Intel Quartus'],
    challenge: 'Keep the scheduler, controller, timers, physical inputs, and displays coordinated without losing a queued floor or leaving the elevator in the wrong state.',
    learning: 'Breaking the system into smaller modules made complicated behaviour much easier to reason about and test. It was also satisfying to watch code turn into something I could control with real switches, buttons, and displays.',
    media: [
      { type: 'video', src: '/projects/elevator-control/demo.m4v', poster: '/projects/elevator-control/video-poster.png', alt: 'Four-floor VHDL elevator controller running on a DE10-Standard FPGA board', caption: 'Working FPGA demonstration' },
      { type: 'image', src: '/projects/elevator-control/architecture.png', alt: 'Quartus block diagram for the VHDL elevator control system', caption: 'System architecture' },
      { type: 'image', src: '/projects/elevator-control/state-machine.png', alt: 'Seven-state finite state machine diagram for the elevator controller', caption: 'Controller state machine' },
    ],
  },
  {
    id: 'to-go-containers',
    title: 'Custom Barware System',
    category: 'Commissioned',
    year: '2026',
    lede: 'Custom organizers built after the off-the-shelf storage kept tipping over during service.',
    description: 'The organizers they had bought did not fit the cups and glassware properly, so they fell over several times a shift, made a mess, and looked rough behind the bar. I measured each station and container, designed fitted holders in Fusion, and refined the prototypes with staff feedback.',
    tags: ['Fusion 360', '3D Printing', 'Product Design', 'Client Work'],
    challenge: 'Replace unstable, poorly fitting storage without taking up more of the limited space behind the bar.',
    learning: 'Watching the job being done was more useful than measuring the counter once and guessing.',
    media: [
      { type: 'image', src: '/projects/to-go-containers/installed.jpeg', alt: 'Custom black honeycomb organizers installed at a bar', caption: 'Installed on location' },
      { type: 'image', src: '/projects/to-go-containers/detail-one.jpeg', alt: 'Detail of custom cup and glass organizers', caption: 'Fitted compartments' },
      { type: 'image', src: '/projects/to-go-containers/detail-two.jpeg', alt: 'Another installed custom barware organizer', caption: 'Designed for service' },
      { type: 'image', src: '/projects/to-go-containers/detail-three.jpeg', alt: 'Custom honeycomb organizers holding two sizes of cups and glasses', caption: 'Fitted for multiple sizes' },
      { type: 'image', src: '/projects/to-go-containers/detail-four.jpeg', alt: 'Multiple honeycomb organizers stocked with cups and glasses behind a bar', caption: 'Stable during service' },
      { type: 'model', src: '/projects/to-go-containers/coffee.glb', alt: 'Interactive 3D model of a to-go coffee cup organizer', caption: 'Coffee organizer — interactive 3D model' },
      { type: 'model', src: '/projects/to-go-containers/beer.glb', alt: 'Interactive 3D model of a beer glass organizer', caption: 'Beer organizer — interactive 3D model' },
      { type: 'model', src: '/projects/to-go-containers/wine.glb', alt: 'Interactive 3D model of a wine glass organizer', caption: 'Wine organizer — interactive 3D model' },
    ],
  },
  {
    id: 'fifa-trophy',
    title: 'FIFA World Cup Trophy Centrepiece',
    category: 'Commissioned',
    year: '2026',
    lede: 'A four-foot World Cup trophy centrepiece made for private events.',
    description: 'I split the shape into printable sections, assembled and filled the seams, then sanded, primed, and painted it. A lot of work went into making one very large gold object look like a single piece.',
    tags: ['Large-Scale Fabrication', '3D Printing', 'Finishing', 'Assembly'],
    challenge: 'Break an organic shape into printable sections while keeping the finished structure rigid and the seams out of sight.',
    learning: 'The fine details made the biggest difference. Filling and sanding the seams took more time than almost anything else, but that work is what made separate printed sections look like one finished piece.',
    pipNote: 'Four feet tall. Nobody asked for subtle.',
    previewLayout: 'portrait',
    media: [
      { type: 'image', src: '/projects/trophy/final.jpeg', alt: 'Finished large gold FIFA World Cup trophy replica', caption: 'Finished display piece', orientation: 'portrait' },
      { type: 'image', src: '/projects/trophy/close-up.jpeg', alt: 'Finished gold FIFA World Cup trophy centrepiece displayed on its podium', caption: 'Finished venue display' },
      { type: 'image', src: '/projects/trophy/painting.jpeg', alt: 'Trophy replica components during priming and painting', caption: 'Surface preparation' },
      { type: 'image', src: '/projects/trophy/full-setup.jpg', alt: 'Finished FIFA World Cup trophy centrepiece in the full rooftop event setup', caption: 'Full event setup', orientation: 'portrait' },
      { type: 'image', src: '/projects/trophy/fabrication.jpeg', alt: 'Black assembled trophy replica sections during fabrication', caption: 'Section assembly', orientation: 'portrait' },
    ],
  },
  {
    id: 'sfu-hub',
    title: 'SFU HUB',
    category: 'School',
    year: '2024',
    lede: 'A student-focused campus web app, built with a team to make everyday SFU information easier to find.',
    description: 'I worked mainly on the backend, building REST APIs, connecting data through Prisma, and writing tests while the team developed the rest of the app.',
    tags: ['TypeScript', 'REST APIs', 'Prisma', 'Unit Testing', 'Team Development'],
    challenge: 'Keep several student tools behind one consistent, testable backend while working across a development team.',
    learning: 'Clear API contracts made it much easier for everyone to work independently without breaking each other’s features.',
    media: [
      { type: 'image', src: '/projects/sfu-hub/home.jpeg', alt: 'SFU HUB student website homepage', caption: 'Student dashboard' },
      { type: 'image', src: '/projects/sfu-hub/parking.jpeg', alt: 'SFU HUB parking information and campus map page', caption: 'Parking tool' },
      { type: 'note', alt: 'Backend development summary', caption: 'Backend contribution', detail: 'REST APIs · Prisma · Unit tests' },
    ],
  },
  {
    id: 'pop-can-holder',
    title: 'Service-Ready Can Holder',
    category: 'Commissioned',
    year: '2026',
    lede: 'A fitted holder that keeps open cans organized and out of sight during service.',
    description: 'I designed it around the cans and the station where it would be used. It is a small part, but it keeps the bar cleaner and makes a repetitive task easier.',
    tags: ['CAD', '3D Printing', 'Rapid Iteration', 'Human-Centred Design'],
    challenge: 'Keep the cans organized without making them harder to reach during service.',
    learning: 'It took a few versions before the shape felt natural to use. Feedback from the bartenders mattered more than my first idea.',
    media: [
      { type: 'image', src: '/projects/pop-can-holder/detail-one.jpeg', alt: 'Detail view of the can holder', caption: 'Installed on location' },
      { type: 'image', src: '/projects/pop-can-holder/installed.jpeg', alt: 'Black honeycomb can holder installed at a bar', caption: 'Honeycomb construction' },
      { type: 'image', src: '/projects/pop-can-holder/detail-two.jpeg', alt: 'Can holder loaded with cans and a bottle', caption: 'In daily use' },
      { type: 'model', src: '/projects/pop-can-holder/model.glb', alt: 'Interactive 3D model of the can holder', caption: 'Interactive 3D model' },
    ],
  },
  {
    id: 'thermostat-cover',
    title: 'Thermostat Cover',
    category: 'Personal',
    year: '2026',
    lede: 'A hinged magnetic cover built because one tiny red screen insisted on lighting the entire room.',
    description: 'I modelled the enclosure to slide over the thermostat and block the display. A hinged panel keeps it accessible, and embedded magnets hold the cover closed.',
    tags: ['CAD', '3D Printing', 'Hinged Mechanism', 'Enclosure Design'],
    challenge: 'Block the light coming from the thermostat without reducing its functionality.',
    learning: 'Different colours of the same material block light very differently. The first print made that clear.',
    pipNote: 'One red screen started all of this.',
    media: [
      { type: 'image', src: '/projects/thermostat-cover/revealed.jpeg', alt: 'White 3D-printed thermostat cover hinged open above the thermostat', caption: 'Hinged access' },
      { type: 'image', src: '/projects/thermostat-cover/front.jpeg', alt: 'White thermostat cover installed on a wall', caption: 'Clean front view' },
      { type: 'image', src: '/projects/thermostat-cover/angle.jpeg', alt: 'Angled view of the installed thermostat cover', caption: 'Mounting detail' },
      { type: 'model', src: '/projects/thermostat-cover/model.glb', alt: 'Interactive 3D model of the thermostat cover', caption: 'Interactive 3D model' },
      { type: 'image', src: '/projects/thermostat-cover/lit.jpeg', alt: 'Original thermostat display glowing red with an SFU mark at night', caption: 'Original display at night' },
      { type: 'image', src: '/projects/thermostat-cover/before.jpeg', alt: 'Original wall-mounted thermostat before the cover was installed', caption: 'Before installation' },
    ],
  },
  {
    id: 'gelato-cart-caddy',
    title: 'Gelato Cart Service Caddy',
    category: 'Commissioned',
    year: '2026',
    lede: 'A fitted cup caddy that freed two gelato wells for two more flavours.',
    description: 'The cart had been using two gelato slots to hold cups. I designed a caddy that slides onto the side instead, working around the handles, knobs, screen, recesses, and the cart’s not-quite-simple shape.',
    tags: ['Fusion 360', '3D Printing', 'On-Site Measurement', 'Product Design', 'Client Work'],
    challenge: 'The caddy had to slide on cleanly without covering or colliding with any of the cart’s controls. There were a surprising number of small shapes and clearances to work around in one tight space.',
    learning: 'Take more measurements and photos than I think I need. My first set missed a few crucial details, and the first fit was very off. I went back, measured everything again, took a lot more photos, and the next version fit properly.',
    media: [
      { type: 'image', src: '/projects/gelato-cart-caddy/installed-angle.jpeg', alt: 'Custom gelato cup caddy fitted to the side of a service cart', caption: 'Installed on the cart' },
      { type: 'image', src: '/projects/gelato-cart-caddy/top-view.jpeg', alt: 'Top view of the fitted caddy holding gelato cups and serving tools', caption: 'Four fitted compartments' },
      { type: 'model', src: '/projects/gelato-cart-caddy/model.glb', alt: 'Interactive 3D model of the gelato cart service caddy', caption: 'Interactive 3D model' },
      { type: 'image', src: '/projects/gelato-cart-caddy/front-view.jpeg', alt: 'Front view of the custom gelato cart caddy in use', caption: 'In service' },
      { type: 'image', src: '/projects/gelato-cart-caddy/side-view.jpeg', alt: 'Side view showing the gelato caddy fitted around the cart hardware', caption: 'Fitted around the hardware' },
    ],
  },
];

const filters: Array<'All' | Category> = ['All', 'Personal', 'Commissioned', 'School'];

function isExpandableMedia(media: Media) {
  return media.type === 'image' || media.type === 'video';
}

function moveLightbox(current: LightboxState | null, direction: number): LightboxState | null {
  if (!current) return null;
  const expandableIndexes = current.project.media.flatMap((media, index) => isExpandableMedia(media) ? [index] : []);
  if (expandableIndexes.length < 2) return current;
  const currentPosition = expandableIndexes.indexOf(current.mediaIndex);
  const nextPosition = (currentPosition + direction + expandableIndexes.length) % expandableIndexes.length;
  return { ...current, mediaIndex: expandableIndexes[nextPosition] };
}

function MediaVisual({ media, compact = false }: { media: Media; compact?: boolean }) {
  if (media.type === 'image') {
    return <img src={media.src} alt={media.alt} loading={compact ? 'lazy' : 'eager'} />;
  }
  if (media.type === 'video') {
    return <video src={media.src} poster={media.poster} aria-label={media.alt} muted={compact} controls={!compact} playsInline preload={compact ? 'none' : 'metadata'} />;
  }
  if (media.type === 'model') {
    return <ModelViewer src={media.src!} alt={media.alt} compact={compact} />;
  }
  return <div className="media-note"><span>MY PART</span><strong>Backend</strong><small>{media.detail}</small></div>;
}

function ProjectCard({ project, onGallery, onMedia }: { project: Project; onGallery: (project: Project) => void; onMedia: (project: Project, media: Media) => void }) {
  const nonModelMedia = project.media.filter((item) => item.type !== 'model');
  const modelPreview = project.media.find((item) => item.type === 'model');
  const previewMedia = modelPreview ? [...nonModelMedia.slice(0, 2), modelPreview] : nonModelMedia.slice(0, 3);
  return (
    <article className="project-card" id={project.id}>
      <div className={`project-media ${project.previewLayout === 'portrait' ? 'project-media-portrait' : ''}`}>
        <div className={`media-grid${previewMedia.length === 2 ? ' media-pair' : ''}`}>
          {previewMedia.map((media, index) => (
            <figure className={`${index === 0 ? 'media-main' : 'media-small'} ${media.type === 'video' ? 'video-thumb' : ''} ${media.type === 'model' ? 'model-thumb' : ''}`} key={`${project.id}-${media.caption}`}>
              <MediaVisual media={media} compact />
              {media.type === 'video' && <span className="play" aria-hidden="true">▶</span>}
              {isExpandableMedia(media) && <button type="button" className="media-expand-trigger" onClick={() => onMedia(project, media)} aria-label={`Open ${media.caption} full screen`}><span aria-hidden="true">⤢</span></button>}
              <figcaption>{media.caption}</figcaption>
            </figure>
          ))}
        </div>
        <button className="gallery-button" onClick={() => onGallery(project)}>
          <span aria-hidden="true">▦</span> View full gallery <b>{project.media.length}</b>
        </button>
      </div>

      <div className="project-copy">
        <div className="project-meta"><span className={`category-dot category-${project.category.toLowerCase()}`} /> {project.category} project <span>{project.year}</span></div>
        <h3>{project.title}</h3>
        <p className="project-lede">{project.lede}</p>
        <p>{project.description}</p>
        <div className="tag-block"><p>Tools &amp; skills</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
        <details><summary><span><b>01</b> The challenge</span><i>+</i></summary><p>{project.challenge}</p></details>
        <details><summary><span><b>02</b> What I learned</span><i>+</i></summary><p>{project.learning}</p></details>
        {project.credits && <details><summary><span><b>03</b> Team &amp; credits</span><i>+</i></summary>{project.credits}</details>}
      </div>
    </article>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<'All' | Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [pipMessage, setPipMessage] = useState<string | null>(null);
  const visibleProjects = useMemo(() => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter), [activeFilter]);
  const lightboxMedia = lightbox ? lightbox.project.media[lightbox.mediaIndex] : null;
  const lightboxMediaCount = lightbox ? lightbox.project.media.filter(isExpandableMedia).length : 0;

  const openLightbox = (project: Project, media: Media) => {
    const mediaIndex = project.media.indexOf(media);
    if (mediaIndex >= 0 && isExpandableMedia(media)) setLightbox({ project, mediaIndex });
  };

  useEffect(() => {
    if (!selectedProject && !lightbox) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else setSelectedProject(null);
      }
      if (lightbox && event.key === 'ArrowLeft') setLightbox((current) => moveLightbox(current, -1));
      if (lightbox && event.key === 'ArrowRight') setLightbox((current) => moveLightbox(current, 1));
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', handleKeyDown); document.body.style.overflow = ''; };
  }, [selectedProject, lightbox]);

  useEffect(() => {
    let frame = 0;
    const updatePip = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stops = Array.from(document.querySelectorAll<HTMLElement>('[data-pip-note]'));
        const target = window.innerHeight * .42;
        const closest = stops.reduce<HTMLElement | null>((best, stop) => {
          if (!best) return stop;
          return Math.abs(stop.getBoundingClientRect().top - target) < Math.abs(best.getBoundingClientRect().top - target) ? stop : best;
        }, null);
        setPipMessage(closest?.dataset.pipNote || null);
      });
    };
    updatePip();
    window.addEventListener('scroll', updatePip, { passive: true });
    window.addEventListener('resize', updatePip);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updatePip);
      window.removeEventListener('resize', updatePip);
    };
  }, [visibleProjects]);

  return (
    <main className="pip-paused">
      <SiteHeader />

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <h1>Hi, I&apos;m Nicholas.</h1>
          <p className="hero-intro">I&apos;m studying electronics engineering at SFU. I like taking an idea, building a first version, and working through the problems until it does what I had in mind. That usually means some mix of electronics, mechanical design, and software.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">See what I&apos;ve made <span aria-hidden="true">↓</span></a><a href="/resume">View my résumé</a></div>
          <p className="hero-now"><b>Interested in:</b> how interactive technology can make ordinary things more memorable and useful.</p>
        </div>
        <div className="hero-scene">
          <div className="hero-board" />
          <figure className="hero-photo hero-photo-main"><span /><img src="/projects/card-shuffler/assembled.png" alt="Nicholas's automated card shuffler prototype" /><figcaption>Automated card shuffler</figcaption></figure>
          <figure className="hero-photo-small"><span /><img src="/projects/trophy/final.jpeg" alt="Nicholas's finished FIFA World Cup trophy centrepiece" /><figcaption>FIFA trophy centrepiece</figcaption></figure>
          <Pip />
        </div>
      </section>

      <section className="work shell" id="work">
        <aside className="pip-project-rail" aria-live="polite"><span /><div className="pip-rail-sticky"><PipWalker />{pipMessage && <p key={pipMessage}>{pipMessage}</p>}</div></aside>
        <div className="work-main">
        <div className="section-heading"><div><p className="eyebrow"><span /> Projects</p><h2>Things I&apos;ve made.</h2></div></div>
        <div className="filters" aria-label="Project categories">{filters.map((filter) => {
          const count = filter === 'All' ? projects.length : projects.filter((project) => project.category === filter).length;
          return <button key={filter} className={activeFilter === filter ? 'filter-active' : ''} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter} <span>{String(count).padStart(2, '0')}</span></button>;
        })}</div>
        <div className="project-list">{visibleProjects.map((project) => <div className="project-stop" key={project.id} data-pip-note={project.pipNote ?? ''}><ProjectCard project={project} onGallery={setSelectedProject} onMedia={openLightbox} /></div>)}</div>
        </div>
      </section>

      <footer id="contact"><div className="shell footer-grid"><div><p className="eyebrow"><span /> Thanks for looking</p><h2>Want to talk?</h2><div className="footer-pip" aria-hidden="true"><PipMini /></div></div><div><p>If you&apos;re hiring for an electronics, prototyping, or hands-on technical role, I&apos;d be happy to hear from you.</p><a href="mailto:npm3@sfu.ca">npm3@sfu.ca ↗</a><br /><a href="/resume">View my résumé →</a><br /><a href="#top">Back to top ↑</a></div></div></footer>

      {selectedProject && <div className="modal-backdrop" onMouseDown={(event) => { if (event.currentTarget === event.target) setSelectedProject(null); }}>
        <section className={`gallery-modal${selectedProject.media.length > 8 ? ' gallery-long' : ''}`} role="dialog" aria-modal="true" aria-labelledby="gallery-title">
          <div className="modal-heading"><div><p className="eyebrow"><span /> Project gallery</p><h2 id="gallery-title">{selectedProject.title}</h2></div><button autoFocus onClick={() => setSelectedProject(null)} aria-label="Close gallery">Close <span aria-hidden="true">×</span></button></div>
          <div className={`gallery-grid${selectedProject.media.length === 2 ? ' gallery-pair' : ''}`}>{selectedProject.media.map((media, index) => {
            const isPortrait = media.orientation === 'portrait';
            const isWide = !isPortrait && (index === 0 || selectedProject.previewLayout === 'portrait');
            const galleryClass = media.type === 'model' ? 'gallery-model' : isPortrait ? 'gallery-portrait' : isWide ? 'gallery-wide' : '';
            return <figure className={galleryClass} key={`${selectedProject.id}-gallery-${index}`}><MediaVisual media={media} />{isExpandableMedia(media) && <button type="button" className="media-expand-trigger" onClick={() => openLightbox(selectedProject, media)} aria-label={`Open ${media.caption} full screen`}><span aria-hidden="true">⤢</span></button>}<figcaption>{media.caption}{media.type === 'model' && <small>Drag to rotate · scroll to zoom</small>}</figcaption></figure>;
          })}</div>
        </section>
      </div>}

      {lightbox && lightboxMedia && isExpandableMedia(lightboxMedia) && <div className="lightbox-backdrop" onMouseDown={(event) => { if (event.currentTarget === event.target) setLightbox(null); }}>
        <section className="lightbox-dialog" role="dialog" aria-modal="true" aria-label={`${lightbox.project.title}: ${lightboxMedia.caption}`}>
          <div className="lightbox-heading"><div><span>{lightbox.project.title}</span><strong>{lightboxMedia.caption}</strong></div><button type="button" autoFocus onClick={() => setLightbox(null)} aria-label="Close full-screen media">Close <span aria-hidden="true">×</span></button></div>
          <div className="lightbox-stage">
            {lightboxMediaCount > 1 && <button type="button" className="lightbox-previous" onClick={() => setLightbox((current) => moveLightbox(current, -1))} aria-label="Previous image or video">←</button>}
            <MediaVisual media={lightboxMedia} />
            {lightboxMediaCount > 1 && <button type="button" className="lightbox-next" onClick={() => setLightbox((current) => moveLightbox(current, 1))} aria-label="Next image or video">→</button>}
          </div>
          <p className="lightbox-help">{lightboxMediaCount > 1 ? 'Use the arrow buttons or your keyboard to browse · Esc to close' : 'Esc to close'}</p>
        </section>
      </div>}
    </main>
  );
}
