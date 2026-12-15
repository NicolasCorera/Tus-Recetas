export function getPlaceholderImage(width, height, text) {
  return `https://placehold.co/${width}x${height}?text=${encodeURIComponent(text)}`;
}
