// Run before local development and production builds. Only write derived assets.
import { mkdir, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import { projects } from '../app/projects/data.ts';
import { previewPath, previewWidths } from '../app/projects/preview-path.ts';

const images = new Set();
const ids = new Set();

for (const project of projects) {
  if (ids.has(project.id)) throw new Error(`Duplicate project ID: ${project.id}`);
  ids.add(project.id);
  if (!project.media.length) throw new Error(`No media for ${project.title}`);

  for (const media of project.media) {
    if (media.type === 'note') continue;
    // Catch missing videos, models and posters before publishing, too.
    await stat(join('public', media.src));
    if (media.type === 'image') images.add(media.src);
    if (media.type === 'video') images.add(media.poster);
  }
}

for (const src of images) {
  const original = join('public', src);
  const { mtimeMs } = await stat(original);
  for (const width of previewWidths) {
    const output = join('public', previewPath(src, width));
    const existing = await stat(output).catch(() => null);
    if (existing && existing.mtimeMs >= mtimeMs) continue;

    await mkdir(dirname(output), { recursive: true });
    await sharp(original)
      .autoOrient()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 84 })
      .toFile(output);
  }
}

console.log(`Checked ${ids.size} projects. Previews ready for ${images.size} images and video posters.`);
