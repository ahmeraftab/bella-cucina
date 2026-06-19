'use client';

import { useRef } from 'react';
import { RotateCcw } from 'lucide-react';
import { ChatWindow, type ChatWindowHandle } from '@/components/ChatWindow';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

export default function Home() {
  const chatRef = useRef<ChatWindowHandle>(null);

  return (
    <div className="flex flex-col h-dvh bg-[#FDF8F0]">
      <SiteHeader
        rightAction={
          <button
            type="button"
            onClick={() => chatRef.current?.reset()}
            title="New conversation"
            aria-label="Start a new conversation"
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/10 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        }
      />

      <main className="flex-1 min-h-0 flex flex-col w-full max-w-2xl mx-auto">
        <ChatWindow ref={chatRef} />
      </main>

      <SiteFooter />
    </div>
  );
}
