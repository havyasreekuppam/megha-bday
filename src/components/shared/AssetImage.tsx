import { useState, type ImgHTMLAttributes } from 'react';

type AssetImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> & {
  src: string;
  fallback: string;
};

export function AssetImage({ src, fallback, alt, ...props }: AssetImageProps) {
  const [current, setCurrent] = useState(src);
  const [fallbackFailed, setFallbackFailed] = useState(false);
  return <img
    {...props}
    src={fallbackFailed ? undefined : current}
    alt={alt}
    onError={() => {
      if (current !== fallback) setCurrent(fallback);
      else setFallbackFailed(true);
    }}
  />;
}
