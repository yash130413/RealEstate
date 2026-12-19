import { ReactNode, useEffect, useState } from 'react';

export type ImagePlayerProps = {
  images: string[];
  interval?: number;
  className?: string;
  renderImage?: (src: string, index: number) => ReactNode;
};

export const ImagePlayer = ({ images, interval = 240, className = '', renderImage }: ImagePlayerProps) => {
  const [index, setIndex] = useState(0);
  const imageKey = images.join('|');

  useEffect(() => {
    if (images.length < 2) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, interval);

    return () => window.clearInterval(timer);
  }, [images.length, interval]);

  useEffect(() => {
    setIndex(0);
  }, [imageKey]);

  const src = images[index] ?? images[0];

  return (
    <div className={`relative overflow-hidden ${className}`} aria-live="polite">
      {renderImage ? (
        <div key={index} className="absolute inset-0 animate-[image-player-fade_180ms_ease_both]">
          {renderImage(src, index)}
        </div>
      ) : (
        <img
          key={index}
          src={src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover animate-[image-player-fade_180ms_ease_both]"
        />
      )}
      <style>{`@keyframes image-player-fade{from{opacity:.25;transform:scale(1.025)}to{opacity:1;transform:scale(1)}}`}</style>
    </div>
  );
};
