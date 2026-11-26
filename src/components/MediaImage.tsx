import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1633] via-[#0F172A] to-[#260813] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Compass className="mb-2 h-7 w-7 text-slate-400" strokeWidth={1.5} />
        <span className="font-display text-lg font-bold tracking-wide text-slate-200">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
