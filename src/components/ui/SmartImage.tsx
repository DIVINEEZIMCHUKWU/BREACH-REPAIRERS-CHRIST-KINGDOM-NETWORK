import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
  aspectClassName?: string;
  onClick?: () => void;
}

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackLabel,
  aspectClassName = '',
  onClick,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#103F9A] ${aspectClassName} ${className}`}
      onClick={onClick}
    >
      {!failed ? (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 bg-[#1244A6]/85 animate-pulse"
              aria-hidden="true"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={loading}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`${imgClassName} transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-6 text-center bg-[#103F9A] border border-white/20">
          <div className="w-12 h-12 rounded-full border border-[#FFD84D]/75 bg-white/15 backdrop-blur-md flex items-center justify-center mb-3">
            <ImageIcon className="w-5 h-5 text-white" />
          </div>
          <p className="text-xs font-medium text-white/95 max-w-[200px]">
            {fallbackLabel || alt}
          </p>
        </div>
      )}
    </div>
  );
}
