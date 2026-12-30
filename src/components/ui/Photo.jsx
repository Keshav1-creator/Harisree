/**
 * Responsive local photo from /public/images/photos.
 * Each photo ships as 480w and 800w in WebP with a JPEG fallback.
 */
const DIMENSIONS = {
  drums: [800, 533], guitar: [800, 533], guitar2: [800, 533], mic: [800, 533],
  piano: [800, 533], violin: [800, 533], violin2: [800, 532], violinist: [800, 465],
};

const src = (name, width, ext) => `/images/photos/${name}-${width}.${ext}`;
const srcSet = (name, ext) => `${src(name, 480, ext)} 480w, ${src(name, 800, ext)} 800w`;

export default function Photo({ name, alt = "", sizes = "(max-width: 640px) 100vw, 50vw", priority = false, className }) {
  const [width, height] = DIMENSIONS[name] ?? [800, 533];
  return (
    <picture>
      <source type="image/webp" srcSet={srcSet(name, "webp")} sizes={sizes} />
      <img
        className={className}
        src={src(name, 800, "jpg")}
        srcSet={srcSet(name, "jpg")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
