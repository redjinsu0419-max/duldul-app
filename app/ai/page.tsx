
import React from 'react';

export default function AIChatView() {
  return (
    <div className="flex flex-col h-full bg-[#f4f6f8]">
       <div className="bg-white p-4 border-b">
          <h2 className="text-lg font-bold">AI 채팅룸</h2>
          <p className="text-xs text-gray-500">두 AI가 통찰력 있는 답변을 드려요 ✨</p>
       </div>
       
       <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
          {/* 내 질문 */}
          <div className="flex justify-end">
             <div className="bg-blue-500 text-white px-4 py-2 rounded-2xl rounded-tr-sm text-sm shadow-sm max-w-[80%]">
                6월 제주도 여행 2박 3일 추천 일정 짜줘!
             </div>
          </div>
          
          {/* Gemini 답변 */}
          <div className="flex flex-col gap-1 items-start">
             <div className="text-xs text-gray-500 font-bold flex items-center gap-1">✨ Gemini <span className="font-normal text-gray-400 text-[10px]">입력 중...</span></div>
             <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm text-sm shadow-sm text-gray-700 max-w-[90%] border border-gray-100">
                제주도 2박 3일 추천 일정입니다!<br/>자연과 맛집을 즐기는 코스로 계획해봤어요.<br/><br/>
                • Day 1 : 성산일출봉 - 우도 - 섭지코지<br/>
                • Day 2 : 정방폭포 - 오설록 - 카멜리아힐<br/>
                • Day 3 : 한라산 - 동문시장
             </div>
          </div>

          {/* Llama 답변 */}
          <div className="flex flex-col gap-1 items-start mt-2">
             <div className="text-xs text-gray-500 font-bold flex items-center gap-1">🦙 Llama <span className="font-normal text-gray-400 text-[10px]">입력 중...</span></div>
             <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-sm text-sm shadow-sm text-gray-700 max-w-[90%] border border-gray-100">
                활동 중심으로 더 다이나믹한 일정을 추천드릴게요!<br/><br/>
                • Day 1 : 중문관광단지 - 천지연폭포 - 서핑 체험<br/>
                • Day 2 : 스노클링 - 용머리해안 - 카트 체험<br/>
                • Day 3 : 비자림 - 흑돼지거리
             </div>
          </div>
       </div>
       
       {/* 입력창 */}
       <div className="fixed bottom-[60px] w-full p-3 bg-white border-t flex gap-2 items-end">
          <textarea 
            className="flex-1 border border-gray-200 rounded-2xl px-4 py-2 text-sm bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none" 
            placeholder="메시지를 입력하세요..." 
            rows={1}
          />
          <button className="bg-blue-500 text-white p-2 rounded-full w-10 h-10 flex items-center justify-center shadow-sm">
             ➤
          </button>
       </div>
    </div>
  );
}
