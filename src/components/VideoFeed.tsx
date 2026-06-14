"use client";

import { useEffect, useRef } from 'react';
import { MOCK_VIDEOS } from '@/constants/mockData';
import VideoPlayer from './VideoPlayer';

export default function VideoFeed() {
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Cấu hình Observer
    const observerOptions = {
      root: feedRef.current, 
      rootMargin: '0px',
      threshold: 0.7, 
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        const videoElement = entry.target as HTMLVideoElement;

        if (entry.isIntersecting) {
          videoElement.play().catch((err) => {
            console.warn("Trình duyệt chặn Autoplay:", err);
          });
        } else {
          videoElement.pause();
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    if (feedRef.current) {
      const videos = feedRef.current.querySelectorAll('video');
      videos.forEach((video) => observer.observe(video));
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div 
      ref={feedRef}
      className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar"
    >
      {MOCK_VIDEOS.map((video) => (
        <VideoPlayer key={video.id} video={video} />
      ))}
    </div>
  );
}