
import './globals.css'
import type { Metadata } from 'next'
import Header from '../components/Header'
import BottomNav from '../components/BottomNav'

export const metadata: Metadata = {
  title: '둘둘 - 모두의 계획, 추억, 대화를 하나로',
  description: '여러 그룹을 쉽고 즐겁게 관리하는 우리만의 공간',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="flex flex-col h-screen text-gray-800">
        <Header />
        <main className="flex-1 overflow-y-auto pb-safe">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  )
}
