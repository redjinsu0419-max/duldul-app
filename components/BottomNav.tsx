
import React from 'react';

export default function BottomNav() {
  const tabs = [
    { name: '홈', icon: '🏠', path: '/' },
    { name: '일정', icon: '📅', path: '/calendar' },
    { name: 'AI', icon: '🤖', path: '/ai' },
    { name: '기록', icon: '📝', path: '/records' },
    { name: '설정', icon: '⚙️', path: '/settings' }
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t flex justify-around items-center py-2 pb-safe z-50">
      {tabs.map(tab => (
        <a href={tab.path} key={tab.name} className="flex flex-col items-center p-2 text-gray-400 hover:text-blue-500 focus:text-blue-500 transition-colors">
          <span className="text-2xl mb-1">{tab.icon}</span>
          <span className="text-[10px] font-medium">{tab.name}</span>
        </a>
      ))}
    </nav>
  );
}
