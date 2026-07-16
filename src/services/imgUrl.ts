/**
 * Rewrites a RAWG media URL to request a 600x400 cropped thumbnail.
 * Falls back to the original URL when it can't be parsed.
 * (Previously this function computed the cropped URL but never returned it.)
 */
const getCroppedImageUrl = (url?: string): string => {
  if (!url) return "";
  const target = "media/";
  const idx = url.indexOf(target);
  if (idx === -1) return url;
  const index = idx + target.length;
  return url.slice(0, index) + "crop/600/400/" + url.slice(index);
};

export default getCroppedImageUrl;
