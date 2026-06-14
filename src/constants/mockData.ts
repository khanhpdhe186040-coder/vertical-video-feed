import { VideoData } from '@/types';

export const MOCK_VIDEOS: VideoData[] = [
  {
    id: '1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    authorName: '@w3schools_bunny',
    description: 'Chú thỏ béo khổng lồ - Big Buck Bunny #animation #funny',
    likesCount: 12500,
  },
  {
    id: '2',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    authorName: '@mdn_vibes',
    description: 'Tận hưởng ngày thứ 6 tuyệt vời cùng thiên nhiên! #friday #chill',
    likesCount: 8900,
  },
  {
    id: '3',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    authorName: '@sintel_official',
    description: 'Trailer phim Sintel - Kỷ nguyên rồng cực kỳ mãn nhãn #sintel #short',
    likesCount: 34500,
  }
];