const warmed = new Set<string>();

export const preloadImage = (src: string): void => {
  if (!src || warmed.has(src)) return;
  warmed.add(src);
  const image = new Image();
  image.src = src;
};
