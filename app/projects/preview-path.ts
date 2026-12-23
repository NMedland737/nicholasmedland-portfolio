// The browser and the build step use the same names for generated previews.
export const previewWidths = [540, 1080] as const;
export function previewPath(src: string, width: number) {
  return `/project-previews${src}.${width}.webp`;
}
