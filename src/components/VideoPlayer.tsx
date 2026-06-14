"use client";

import { useState, useRef } from 'react';
import { VideoData } from '@/types';

interface VideoPlayerProps {
  video: VideoData;
}

export default function VideoPlayer({ video }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(video.likesCount);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation(); 
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="relative w-full h-full flex justify-center items-center bg-black snap-start">
      <div className="relative w-full h-full lg:w-[400px] lg:h-[80vh] lg:rounded-2xl overflow-hidden shadow-2xl bg-gray-900">
        
        {/* === THÀNH PHẦN VIDEO === */}
        <video
          ref={videoRef}
          src={video.videoUrl}
          className="w-full h-full object-cover cursor-pointer"
          loop
          playsInline
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="bg-black/40 rounded-full p-4">
              <svg className="w-12 h-12 text-white/80 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </div>
          </div>
        )}

        {/* === TÊN TÁC GIẢ VÀ MÔ TẢ NGẮN === */}
        <div className="absolute bottom-6 left-4 right-20 text-white z-10 drop-shadow-md">
          <h3 className="font-bold text-base mb-1">{video.authorName}</h3>
          <p className="text-sm line-clamp-2">{video.description}</p>
        </div>

        {/* === DẢI NÚT TƯƠNG TÁC BÊN PHẢI === */}
        <div className="absolute bottom-6 right-4 flex flex-col gap-6 items-center z-10">
          
          {/* Nút Like */}
          <button onClick={handleLike} className="flex flex-col items-center gap-1 group">
            <div className="bg-gray-800/60 p-3 rounded-full backdrop-blur-sm group-hover:bg-gray-700 transition">
              <svg 
                className={`w-7 h-7 transition-colors duration-300 ${isLiked ? 'text-red-500 fill-red-500' : 'text-white fill-none'}`} 
                viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <span className="text-xs font-semibold drop-shadow-md">{likeCount}</span>
          </button>

          {/* Nút Bình luận */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="bg-gray-800/60 p-3 rounded-full backdrop-blur-sm group-hover:bg-gray-700 transition">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <span className="text-xs font-semibold drop-shadow-md">120</span>
          </button>

          {/* Nút Chia sẻ */}
          <button className="flex flex-col items-center gap-1 group">
            <div className="bg-gray-800/60 p-3 rounded-full backdrop-blur-sm group-hover:bg-gray-700 transition">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6.632l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
            <span className="text-xs font-semibold drop-shadow-md">Share</span>
          </button>

        </div>
      </div>
    </div>
  );
}