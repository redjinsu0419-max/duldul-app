
import React from 'react';

export default function RecordsView() {
  return (
    <div className="p-4 bg-white min-h-full space-y-6">
       <div className="flex bg-gray-100 p-1 rounded-full">
          <button className="flex-1 bg-white shadow-sm rounded-full py-1 text-sm font-bold text-blue-500">사진</button>
          <button className="flex-1 py-1 text-sm text-gray-500">타임라인</button>
          <button className="flex-1 py-1 text-sm text-gray-500">장소</button>
       </div>
       
       <div>
          <div className="flex justify-between items-center mb-3">
             <h3 className="font-bold text-gray-800">6월의 추억</h3>
             <span className="text-xs text-gray-400">더보기 &gt;</span>
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden">
             <div className="bg-gray-200 aspect-square"></div>
             <div className="bg-gray-300 aspect-square"></div>
             <div className="bg-gray-200 aspect-square"></div>
             <div className="bg-gray-300 aspect-square"></div>
             <div className="bg-gray-200 aspect-square"></div>
             <div className="bg-gray-700 aspect-square flex items-center justify-center text-white text-xs font-bold">+12</div>
          </div>
       </div>

       <div>
          <div className="flex justify-between items-center mb-3">
             <h3 className="font-bold text-gray-800">최근 앨범</h3>
             <span className="text-xs text-gray-400">더보기 &gt;</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
             <div className="min-w-[120px]">
                <div className="w-full aspect-square bg-gray-200 rounded-xl mb-1"></div>
                <p className="text-xs font-bold">2024 봄 여행</p>
             </div>
             <div className="min-w-[120px]">
                <div className="w-full aspect-square bg-gray-200 rounded-xl mb-1"></div>
                <p className="text-xs font-bold">어버이날</p>
             </div>
             <div className="min-w-[120px]">
                <div className="w-full aspect-square bg-gray-200 rounded-xl mb-1"></div>
                <p className="text-xs font-bold">캠핑 모임</p>
             </div>
          </div>
       </div>
    </div>
  );
}
