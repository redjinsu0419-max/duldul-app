
import React from 'react';

export default function Header() {
  return (
    <header className="bg-white px-4 py-3 flex items-center justify-between sticky top-0 z-50 shadow-sm">
      <div className="flex items-center gap-1 cursor-pointer">
        <span className="text-blue-500 font-bold text-xl">👥</span>
        <select className="text-lg font-bold bg-transparent border-none outline-none text-gray-900 appearance-none">
          <option>우리 가족</option>
          <option>여행 친구</option>
          <option>회사 동기</option>
        </select>
        <span className="text-xs text-gray-500">▼</span>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-gray-500 text-xl">🔔</button>
        {/* 내 프로필 아이콘 (하드코딩 제거, DB 데이터 연동 예정) */}
        <div className="w-8 h-8 bg-gray-200 rounded-full border border-gray-300"></div>
      </div>
    </header>
  );
}
