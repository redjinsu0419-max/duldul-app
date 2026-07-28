
import React from 'react';

export default function SettingsView() {
  return (
    <div className="p-4 bg-[#f4f6f8] min-h-full space-y-4">
       <h2 className="text-xl font-bold mb-4">설정</h2>
       
       <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
          <div>
             <h3 className="font-bold text-gray-800">지민</h3>
             <p className="text-xs text-gray-500">jimin@duldul.com</p>
          </div>
          <button className="ml-auto text-gray-400">&gt;</button>
       </div>

       <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-50 flex items-center gap-3">
             <span className="text-xl">🔔</span>
             <div className="flex-1"><p className="text-sm font-bold text-gray-700">알림 설정</p></div>
             <span className="text-gray-400">&gt;</span>
          </div>
          <div className="p-4 border-b border-gray-50 flex items-center gap-3">
             <span className="text-xl">👥</span>
             <div className="flex-1"><p className="text-sm font-bold text-gray-700">참여 중인 그룹 <span className="text-blue-500 ml-1">3개</span></p></div>
             <span className="text-gray-400">&gt;</span>
          </div>
          <div className="p-4 border-b border-gray-50 flex items-center gap-3">
             <span className="text-xl">✉️</span>
             <div className="flex-1"><p className="text-sm font-bold text-gray-700">그룹 초대 설정</p></div>
             <span className="text-gray-400">&gt;</span>
          </div>
          <div className="p-4 flex items-center gap-3">
             <span className="text-xl">⚙️</span>
             <div className="flex-1"><p className="text-sm font-bold text-gray-700">앱 환경 설정</p></div>
             <span className="text-gray-400">&gt;</span>
          </div>
       </div>
    </div>
  );
}
