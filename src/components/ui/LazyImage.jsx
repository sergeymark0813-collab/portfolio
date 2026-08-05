import { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Lazy, layout-stable image with a shimmering placeholder that
 * cross-fades into the real asset once decoded.
 */
export default function LazyImage({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  priority = false,
  sizes,
  ...rest
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span
      className={`relative block overflow-hidden bg-surface-2 ${className}`}
      style={{ aspectRatio: width && height ? `${width} / ${height}` : undefined }}
    >
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-shimmer bg-[linear-gradient(100deg,#18181B_20%,#26262b_40%,#18181B_60%)]
                     bg-[length:200%_100%]"
        />
      )}

      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        initial={false}
        animate={{ opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.04 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`h-full w-full object-cover ${imgClassName}`}
        {...rest}
      />
    </span>
  );
}
