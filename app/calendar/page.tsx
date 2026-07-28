
import React from 'react';

export default function CalendarView() {
  return (
    <div className="p-4 bg-white min-h-full">
       <div className="text-center font-bold text-lg mb-4">2024년 5월</div>
       {/* 달력 컴포넌트 자리 (UI 생략) */}
       <div className="w-full h-64 bg-gray-50 border rounded-xl mb-6 flex items-center justify-center text-gray-400">달력 UI</div>
       
       <h3 className="text-sm font-bold text-gray-700 mb-3">다가오는 일정</h3>
       <div className="space-y-3">
          <div className="border border-gray-100 p-4 rounded-2xl flex items-center gap-4">
             <div className="flex-1">
               <p className="text-red-500 text-xs font-bold mb-1">5.18 (토) 오후 2:00</p>
               <h4 className="font-bold text-base">어버이날 가족 식사</h4>
               <p className="text-gray-400 text-xs">서울 마포구 · 참가 6명</p>
             </div>
          </div>
          <div className="border border-gray-100 p-4 rounded-2xl flex items-center gap-4">
             <div className="flex-1">
               <p className="text-green-500 text-xs font-bold mb-1">5.25 (토) 오전 10:00</p>
               <h4 className="font-bold text-base">한강 피크닉</h4>
               <p className="text-gray-400 text-xs">여의도 한강공원 · 참가 6명</p>
             </div>
          </div>
       </div>
    </div>
  );
}
