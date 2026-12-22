'use client';

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  forwardRef,
  useImperativeHandle,
  memo,
} from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport, type UIMessage } from 'ai';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, AlertCircle, RefreshCw } from 'lucide-react';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';

const STORAGE_KEY = 'bella-cucina-chat';

const WELCOME_MESSAGE =
  "Buonasera! I'm Sofia, your personal guide to Bella Cucina. Whether you're curious about our seasonal menu, want to make a reservation, or have questions about dietary options, I'm here to help. What can I assist you with today?";

function loadStoredMessages(): UIMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export interface ChatWindowHandle {
  reset: () => void;
}

const ChatWindowComponent = forwardRef<ChatWindowHandle>(function ChatWindow(_, ref) {
  const [ready, setReady] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);
  const sendingRef = useRef(false);

  // Always start with empty messages — SSR-safe (no localStorage on server)
  const { messages, sendMessage, status, error, clearError, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
    messages: [],
  });

  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const timestampsRef = useRef(new Map<string, Date>());

  const isResponding = status === 'submitted' || status === 'streaming';

  // 150ms skeleton delay before showing welcome message
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 150);
    return () => clearTimeout(t);
  }, []);

  // Load stored messages after hydration — must run before the save effect to avoid
  // overwriting localStorage with [] before we've read it.
  useEffect(() => {
    const stored = loadStoredMessages();
    if (stored.length > 0) setMessages(stored);
    setIsHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reset deduplication lock when response completes
  useEffect(() => {
    if (status === 'ready') sendingRef.current = false;
  }, [status]);

  // Stamp each message the first time it's seen
  messages.forEach((m) => {
    if (!timestampsRef.current.has(m.id)) {
      timestampsRef.current.set(m.id, new Date());
    }
  });

  // Persist to localStorage — guarded until hydration so we don't clobber stored data
  useEffect(() => {
    if (!isHydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {}
  }, [messages, isHydrated]);

  // Auto-scroll to bottom when new content arrives (unless user scrolled up)
  useEffect(() => {
    if (!showScrollBtn) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isResponding, showScrollBtn]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distFromBottom > 120);
  }, []);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    setShowScrollBtn(false);
  }, []);

  const handleClearAndRestart = useCallback(() => {
    clearError();
    setMessages([]);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    timestampsRef.current.clear();
    sendingRef.current = false;
  }, [clearError, setMessages]);

  const handleSend = useCallback((text: string) => {
    if (sendingRef.current || isResponding) return;
    sendingRef.current = true;
    clearError();
    sendMessage({ text });
  }, [isResponding, clearError, sendMessage]);

  useImperativeHandle(ref, () => ({ reset: handleClearAndRestart }), [handleClearAndRestart]);

  return (
    <div className="flex flex-col flex-1 min-h-0 relative">
      {/* Message list */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-6 space-y-4 scrollbar-thin texture-bg"
      >
        {/* Welcome message — skeleton until ready */}
        {!ready ? (
          <div className="flex items-end gap-2.5">
            <div className="w-7 h-7 rounded-full bg-[#E8E0D5] animate-pulse flex-shrink-0" />
            <div className="max-w-[78%] w-full space-y-2">
              <div className="h-2.5 w-12 bg-[#E8E0D5] rounded animate-pulse" />
              <div className="h-16 bg-[#E8E0D5] rounded-2xl animate-pulse" />
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex items-end gap-2.5"
          >
            <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#5C6B2E] flex items-center justify-center mb-0.5 shadow-sm">
              <span className="text-white text-[11px] font-display font-bold leading-none">S</span>
            </div>
            <div className="max-w-[78%]">
              <p className="text-[10px] text-[#BBAAA0] mb-1 ml-1 tracking-wide">Sofia</p>
              <div className="bg-white text-[#2C2C2C] rounded-2xl rounded-bl-none px-4 py-3 text-sm leading-relaxed shadow-[0_2px_16px_rgba(0,0,0,0.07)] border border-[#F0EBE3]">
                {WELCOME_MESSAGE}
              </div>
            </div>
          </motion.div>
        )}

        <AnimatePresence initial={false}>
          {messages.map((message, index) => {
            const isLastAssistant =
              status === 'streaming' &&
              index === messages.length - 1 &&
              message.role === 'assistant';
            return (
              <ChatMessage
                key={message.id}
                message={message}
                isStreaming={isLastAssistant}
                timestamp={timestampsRef.current.get(message.id)}
              />
            );
          })}
        </AnimatePresence>

        {/* Typing indicator (submitted state — before first token arrives) */}
        <AnimatePresence>
          {status === 'submitted' && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="flex items-end gap-2.5"
            >
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#5C6B2E] flex items-center justify-center mb-0.5 shadow-sm">
                <span className="text-white text-[11px] font-display font-bold leading-none">S</span>
              </div>
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error state — Sofia-style bubble with retry */}
        <AnimatePresence>
          {error && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="flex items-end gap-2.5"
            >
              <div className="flex-shrink-0 w-7 h-7 rounded-full bg-[#5C6B2E] flex items-center justify-center mb-0.5 shadow-sm">
                <span className="text-white text-[11px] font-display font-bold leading-none">S</span>
              </div>
              <div className="max-w-[78%]">
                <p className="text-[10px] text-[#BBAAA0] mb-1 ml-1 tracking-wide">Sofia</p>
                <div className="bg-white text-[#2C2C2C] rounded-2xl rounded-bl-none px-4 py-3 text-sm shadow-[0_2px_16px_rgba(0,0,0,0.07)] border border-[#F5C6B0]">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-[#C4622D] flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[#2C2C2C] leading-relaxed">
                        Sorry, I&apos;m having trouble connecting right now. Please try again or call us at{' '}
                        <span className="text-[#C4622D] font-medium">(212) 555-0184</span>.
                      </p>
                      <button
                        onClick={clearError}
                        className="mt-2 flex items-center gap-1 text-xs text-[#C4622D] font-medium hover:opacity-70 transition-opacity"
                      >
                        <RefreshCw className="w-3 h-3" />
                        Try again
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} className="h-1" />
      </div>

      {/* Scroll-to-bottom FAB */}
      <AnimatePresence>
        {showScrollBtn && (
          <motion.button
            key="scroll-btn"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            onClick={scrollToBottom}
            aria-label="Scroll to bottom"
            className="absolute bottom-24 right-4 w-9 h-9 rounded-full bg-white shadow-[0_2px_12px_rgba(0,0,0,0.15)] flex items-center justify-center text-[#C4622D] hover:bg-[#FDF8F0] transition-colors z-10"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Input */}
      <ChatInput
        onSend={handleSend}
        disabled={isResponding}
        isStreaming={status === 'streaming'}
        showSuggestions={messages.length === 0}
      />
    </div>
  );
});

export const ChatWindow = memo(ChatWindowComponent);
