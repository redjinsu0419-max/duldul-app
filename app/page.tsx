
import React from 'react';

export default function Home() {
  return (
    <div className="p-4 space-y-6 bg-[#f4f6f8] min-h-full">
      
      {/* 환영 메시지 */}
      <div>
        <h1 className="text-2xl font-bold">안녕하세요, 지민님! 👋</h1>
        <p className="text-gray-500 text-sm">오늘도 함께해요.</p>
      </div>

      {/* 접속자 상태창 (Pulse 효과 적용) */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-bold text-gray-700">온라인 멤버 4명</h3>
        </div>
        <div className="flex gap-3">
          {/* 접속 중인 멤버 (은은한 펄스 효과) */}
          <div className="relative">
             <div className="w-12 h-12 bg-blue-100 rounded-full animate-pulse-soft"></div>
             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="relative">
             <div className="w-12 h-12 bg-pink-100 rounded-full animate-pulse-soft"></div>
             <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          {/* 미접속 멤버 (효과 없음) */}
          <div className="w-12 h-12 bg-gray-200 rounded-full opacity-50"></div>
          <div className="w-12 h-12 bg-gray-200 rounded-full opacity-50 flex items-center justify-center text-gray-500 text-xs">+2</div>
        </div>
      </div>

      {/* 다가오는 일정 */}
      <div>
        <h3 className="text-sm font-bold text-gray-700 mb-3">다가오는 일정</h3>
        <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="flex-1">
            <p className="text-blue-500 text-xs font-bold mb-1">5.18 (토) 오후 2:00</p>
            <h4 className="font-bold text-lg">어버이날 가족 식사</h4>
            <p className="text-gray-400 text-xs">서울 마포구</p>
          </div>
          <div className="w-16 h-16 bg-gray-100 rounded-xl"></div>
        </div>
      </div>

      {/* 퀵 메뉴 4그리드 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col justify-center items-start">
           <span className="text-green-500 text-xl mb-2">✅</span>
           <span className="font-bold text-sm">할일 <span className="text-gray-400">5</span></span>
           <span className="text-xs text-gray-400">오늘 남은 할 일</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col justify-center items-start">
           <span className="text-blue-500 text-xl mb-2">📢</span>
           <span className="font-bold text-sm">공지 <span className="text-gray-400">3</span></span>
           <span className="text-xs text-gray-400">새 공지 확인하기</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col justify-center items-start">
           <span className="text-purple-500 text-xl mb-2">🖼️</span>
           <span className="font-bold text-sm">사진</span>
           <span className="text-xs text-gray-400">새 사진 12개</span>
        </div>
        <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col justify-center items-start">
           <span className="text-orange-500 text-xl mb-2">📍</span>
           <span className="font-bold text-sm">장소</span>
           <span className="text-xs text-gray-400">최근 방문지 보기</span>
        </div>
      </div>
    </div>
  );
}
