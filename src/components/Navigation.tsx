import Link from 'next/link';

const NAV_ITEMS = [
  {
    name: 'Trang chủ',
    path: '/',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3L4 9v12h5v-7h6v7h5V9z" />
      </svg>
    ),
  },
  {
    name: 'Khám phá',
    path: '#',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
  },
  {
    name: 'Hồ sơ',
    path: '#',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
  },
];

export default function Navigation() {
  return (
    <nav className="fixed z-50 bottom-0 left-0 w-full h-16 bg-black border-t border-gray-800 flex justify-around items-center lg:top-0 lg:w-20 lg:h-screen lg:flex-col lg:justify-center lg:gap-10 lg:border-t-0 lg:border-r">
      {NAV_ITEMS.map((item) => (
        <Link 
          key={item.name} 
          href={item.path} 
          className="flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors duration-200"
        >
          {item.icon}
          <span className="text-[10px] lg:text-xs font-medium">{item.name}</span>
        </Link>
      ))}
    </nav>
  );
}