'use client';

import { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check } from 'lucide-react';
import type { UIMessage } from 'ai';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { cn } from '@/lib/utils';

interface ChatMessageProps {
  message: UIMessage;
  isStreaming?: boolean;
  timestamp?: Date;
}

function formatTime(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

function useTimestampLabel(timestamp: Date | undefined): string {
  const [label, setLabel] = useState<string>(() => {
    if (!timestamp) return '';
    const age = Date.now() - timestamp.getTime();
    return age < 60_000 ? 'Just now' : formatTime(timestamp);
  });

  useEffect(() => {
    if (!timestamp) return;
    const age = Date.now() - timestamp.getTime();
    if (age >= 60_000) {
      setLabel(formatTime(timestamp));
      return;
    }
    const t = setTimeout(() => setLabel(formatTime(timestamp)), 60_000 - age);
    return () => clearTimeout(t);
  }, [timestamp]);

  return label;
}

const assistantMarkdown = {
  p: ({ children }: React.ComponentPropsWithoutRef<'p'>) => (
    <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
  ),
  ul: ({ children }: React.ComponentPropsWithoutRef<'ul'>) => (
    <ul className="list-disc list-outside ml-4 mb-2 space-y-0.5">{children}</ul>
  ),
  ol: ({ children }: React.ComponentPropsWithoutRef<'ol'>) => (
    <ol className="list-decimal list-outside ml-4 mb-2 space-y-0.5">{children}</ol>
  ),
  li: ({ children }: React.ComponentPropsWithoutRef<'li'>) => (
    <li className="leading-relaxed">{children}</li>
  ),
  strong: ({ children }: React.ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-semibold text-[#1C1C1C]">{children}</strong>
  ),
  em: ({ children }: React.ComponentPropsWithoutRef<'em'>) => (
    <em className="italic">{children}</em>
  ),
  h3: ({ children }: React.ComponentPropsWithoutRef<'h3'>) => (
    <h3 className="font-semibold text-[#1C1C1C] mt-2 mb-1">{children}</h3>
  ),
  code: ({ children }: React.ComponentPropsWithoutRef<'code'>) => (
    <code className="bg-[#F5EFE6] px-1 py-0.5 rounded text-xs font-mono text-[#C4622D]">
      {children}
    </code>
  ),
};

const userMarkdown = {
  p: ({ children }: React.ComponentPropsWithoutRef<'p'>) => (
    <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
  ),
  ul: ({ children }: React.ComponentPropsWithoutRef<'ul'>) => (
    <ul className="list-disc list-outside ml-4 mb-2 space-y-0.5">{children}</ul>
  ),
  ol: ({ children }: React.ComponentPropsWithoutRef<'ol'>) => (
    <ol className="list-decimal list-outside ml-4 mb-2 space-y-0.5">{children}</ol>
  ),
  li: ({ children }: React.ComponentPropsWithoutRef<'li'>) => (
    <li className="leading-relaxed">{children}</li>
  ),
  strong: ({ children }: React.ComponentPropsWithoutRef<'strong'>) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
};

export const ChatMessage = memo(function ChatMessage({
  message,
  isStreaming,
  timestamp,
}: ChatMessageProps) {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);
  const timeLabel = useTimestampLabel(timestamp);

  const text = message.parts
    .filter((p): p is Extract<typeof p, { type: 'text' }> => p.type === 'text')
    .map((p) => p.text)
    .join('');

  if (!text) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard access may be denied in some contexts
    }
  };

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="flex justify-end"
      >
        <div className="max-w-[78%]">
          <div className="flex items-baseline justify-end gap-2 mb-1 mr-1">
            {timeLabel && (
              <span className="text-[10px] text-[#C0B0A8]">{timeLabel}</span>
            )}
            <span className="text-[10px] text-[#BBAAA0] tracking-wide">You</span>
          </div>
          <div className="group relative">
            <button
              onClick={handleCopy}
              aria-label="Copy message"
              className="absolute -top-2 right-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-6 h-6 rounded-md bg-white border border-[#EDE5DB] shadow-sm flex items-center justify-center text-[#C0B0A8] hover:text-[#C4622D]"
            >
              {copied ? (
                <Check className="w-3 h-3 text-[#5C6B2E]" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </button>
            <div className="bg-[#C4622D] text-white rounded-2xl rounded-br-none px-4 py-3 text-sm shadow-sm">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={userMarkdown as never}>
                {text}
              </ReactMarkdown>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="flex items-end gap-2.5"
    >
      <div className="flex-shrink-0 self-end mb-0.5 w-7 h-7 rounded-full bg-[#5C6B2E] flex items-center justify-center shadow-sm">
        <span className="text-white text-[11px] font-display font-bold leading-none">S</span>
      </div>

      <div className={cn('max-w-[78%]', isStreaming && 'min-w-[60px]')}>
        <div className="flex items-baseline gap-2 mb-1 ml-1">
          <span className="text-[10px] text-[#BBAAA0] tracking-wide">Sofia</span>
          {timeLabel && !isStreaming && (
            <span className="text-[10px] text-[#C0B0A8]">{timeLabel}</span>
          )}
        </div>
        <div className="group relative">
          {!isStreaming && (
            <button
              onClick={handleCopy}
              aria-label="Copy message"
              className="absolute -top-2 right-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-150 w-6 h-6 rounded-md bg-white border border-[#EDE5DB] shadow-sm flex items-center justify-center text-[#C0B0A8] hover:text-[#C4622D]"
            >
              {copied ? (
                <Check className="w-3 h-3 text-[#5C6B2E]" />
              ) : (
                <Copy className="w-3 h-3" />
              )}
            </button>
          )}
          <div className="bg-white text-[#2C2C2C] rounded-2xl rounded-bl-none px-4 py-3 text-sm shadow-[0_2px_16px_rgba(0,0,0,0.07)] border border-[#F0EBE3]">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={assistantMarkdown as never}>
              {text}
            </ReactMarkdown>
            {isStreaming && (
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-block w-[2px] h-[14px] bg-[#C4622D] ml-0.5 align-middle rounded-full"
              />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});
