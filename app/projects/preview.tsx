/* eslint-disable @next/next/no-img-element */
import { previewPath, previewWidths } from './preview-path';

type PreviewProps = {
  src: string;
  alt: string;
  sizes: string;
  position?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
};

export default function Preview({ src, alt, sizes, position, loading = 'lazy', priority }: PreviewProps) {
  return (
    <img
      src={src}
      srcSet={previewWidths.map((width) => `${previewPath(src, width)} ${width}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      style={{ objectPosition: position }}
      onError={(event) => {
        // New photos added to a running preview may not have thumbnails yet.
        event.currentTarget.removeAttribute('srcset');
      }}
    />
  );
}
