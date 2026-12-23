/* eslint-disable @next/next/no-img-element */
import { useState } from 'react';
import Preview from './preview';
import Dialog from '../dialog';
import ModelViewer from '../model-viewer';
import type { Media, Photo, Project, Video } from './data';

function getPreview(media: Media[]) {
  const model = media.find((item) => item.type === 'model');
  const shots = media.filter((item) => item.type !== 'model');
  return model ? [...shots.slice(0, 2), model] : shots.slice(0, 3);
}

type ThumbnailProps = {
  media: Media;
  compact?: boolean;
  open: (item: Photo | Video) => void;
};

function Thumbnail({ media, compact = false, open }: ThumbnailProps) {
  if (media.type === 'note') {
    return (
      <div className="media-note" aria-label={media.alt}>
        <strong>{media.caption}</strong>
        <span>{media.detail}</span>
      </div>
    );
  }
  if (media.type === 'model') {
    return (
      <figure>
        <ModelViewer src={media.src} alt={media.alt} compact={compact} />
        <figcaption>
          {media.caption}
          {!compact && <small>Drag to rotate · Scroll to zoom</small>}
        </figcaption>
      </figure>
    );
  }

  const video = media.type === 'video';
  return (
    <figure className={media.type === 'image' && media.orientation === 'portrait' ? 'portrait' : undefined}>
      <button
        type="button"
        aria-label={`${video ? 'Play video' : 'Open photo'} — ${media.caption}`}
        onClick={() => open(media)}
      >
        <Preview
          src={video ? media.poster : media.src}
          alt={media.alt}
          sizes={compact ? '(max-width: 816px) 88vw, min(42vw, 540px)' : '(max-width: 672px) 90vw, 470px'}
          position={compact && !video ? media.position : undefined}
        />
        {video && <span className="play" aria-hidden="true" />}
      </button>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

function Lightbox({ project, initial, close }: {
  project: Project;
  initial: Photo | Video;
  close: () => void;
}) {
  const items = project.media.filter((media) => media.type === 'image' || media.type === 'video');
  const [index, setIndex] = useState(() => items.indexOf(initial));
  const [playOnOpen, setPlayOnOpen] = useState(true);
  const current = items[index];

  function step(by: number) {
    setPlayOnOpen(false);
    setIndex((n) => (n + by + items.length) % items.length);
  }

  return (
    <Dialog className="lightbox" title={project.title} onDismiss={close} onStep={step}>
      <header>
        <h2 aria-live="polite">{current.caption}</h2>
        <button className="close" aria-label="Close full-screen media" onClick={close}>Close</button>
      </header>
      {current.type === 'image'
        ? <img src={current.src} alt={current.alt} />
        : <video key={current.src} src={current.src} poster={current.poster} controls playsInline autoPlay={playOnOpen} aria-label={current.alt} />}
      {items.length > 1 && (
        <div className="lightbox-controls">
          <button onClick={() => step(-1)}>Previous</button>
          <span>{index + 1} of {items.length}</span>
          <button onClick={() => step(1)}>Next</button>
        </div>
      )}
    </Dialog>
  );
}

export default function ProjectMedia({ project }: { project: Project }) {
  const [showGallery, setShowGallery] = useState(false);
  const [selected, setSelected] = useState<Photo | Video | null>(null);
  const preview = getPreview(project.media);
  const layout = project.previewLayout ?? (preview.length < 3 ? 'stack' : 'landscape');

  function thumbnail(media: Media, compact: boolean) {
    const key = media.type === 'note' ? media.caption : media.src;
    return <Thumbnail key={key} media={media} compact={compact} open={setSelected} />;
  }

  return (
    <div className="project-media">
      <div className={`previews previews-${layout}`}>
        {preview.map((media) => thumbnail(media, true))}
      </div>
      <button className="gallery-button" onClick={() => setShowGallery(true)}>
        <span className="grid-icon" aria-hidden="true" />
        View full gallery <span>({project.media.length})</span>
      </button>

      {showGallery && (
        <Dialog className="gallery" title={`Media for ${project.title}`} onDismiss={() => setShowGallery(false)}>
          <header>
            <h2>{project.title}</h2>
            <button className="close" aria-label="Close gallery" onClick={() => setShowGallery(false)}>Close</button>
          </header>
          <div className="gallery-grid">
            {project.media.map((media) => thumbnail(media, false))}
          </div>
        </Dialog>
      )}
      {selected && <Lightbox project={project} initial={selected} close={() => setSelected(null)} />}
    </div>
  );
}
