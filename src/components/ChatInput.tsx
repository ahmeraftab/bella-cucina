'use client';

import { memo, useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';

const SUGGESTED_QUESTIONS = [
  'What are your hours?',
  'Tell me about your pasta dishes',
  'Do you accommodate dietary restrictions?',
  'How can I make a reservation?',
];

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  isStreaming?: boolean;
  showSuggestions?: boolean;
}

export const ChatInput = memo(function ChatInput({
  onSend,
  disabled,
  isStreaming,
  showSuggestions,
}: ChatInputProps) {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  }, [input]);

  const handleSubmit = () => {
    if (!input.trim() || disabled) return;
    onSend(input.trim());
    setInput('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div
      className="flex-shrink-0 bg-white border-t border-[#EDE5DB] shadow-[0_-4px_24px_rgba(0,0,0,0.06)]"
      style={{ paddingBottom: 'max(0px, env(safe-area-inset-bottom))' }}
    >
      {/* Suggested questions */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
            transition={{ duration: 0.2 }}
            className="px-4 pt-4 pb-0"
          >
            <p className="text-[9px] tracking-[0.22em] uppercase text-[#C0B0A8] text-center mb-2.5">
              Ask Sofia
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {SUGGESTED_QUESTIONS.map((q) => (
                <motion.button
                  key={q}
                  type="button"
                  onClick={() => !disabled && onSend(q)}
                  disabled={disabled}
                  aria-label={q}
                  whileHover={{ scale: 1.03, backgroundColor: '#C4622D', color: '#fff', borderColor: '#C4622D' }}
                  whileTap={{ scale: 0.97 }}
                  className={cn(
                    'text-xs px-3.5 py-1.5 rounded-full',
                    'border border-[#C4622D]/50 text-[#C4622D]',
                    'transition-colors duration-150 cursor-pointer',
                    'disabled:opacity-40 disabled:cursor-not-allowed',
                  )}
                >
                  {q}
                </motion.button>
              ))}
            </div>
            <div className="mt-3.5 h-px bg-gradient-to-r from-transparent via-[#EDE5DB] to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input row */}
      <div className="flex items-end gap-2.5 px-4 pt-3 pb-3">
        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value.slice(0, 500))}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            placeholder="Ask about our menu, hours, reservations…"
            aria-label="Message input"
            rows={1}
            maxLength={500}
            className={cn(
              'w-full resize-none rounded-2xl',
              'border border-[#EDE5DB] bg-[#FDFAF7]',
              'px-4 py-3 text-sm text-[#2C2C2C]',
              'placeholder:text-[#C0B0A8]',
              'focus:outline-none focus:ring-2 focus:ring-[#C4622D]/20 focus:border-[#C4622D]/40',
              'disabled:opacity-50 disabled:cursor-not-allowed',
              'transition-all overflow-hidden',
              input.length > 0 && 'pr-14',
            )}
            style={{ maxHeight: '108px' }}
          />
          {input.length > 0 && (
            <span
              className={cn(
                'absolute bottom-3 right-3 text-[10px] pointer-events-none',
                input.length >= 480 ? 'text-[#C4622D]' : 'text-[#C0B0A8]',
              )}
            >
              {input.length}/500
            </span>
          )}
        </div>

        <div className="relative flex-shrink-0">
          {isStreaming && (
            <span className="absolute inset-0 rounded-2xl bg-[#C4622D]/40 animate-ping" />
          )}
          <motion.button
            type="button"
            onClick={handleSubmit}
            disabled={disabled || !input.trim()}
            aria-label="Send message"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className={cn(
              'relative w-11 h-11 rounded-2xl',
              'bg-[#C4622D] text-white shadow-md',
              'flex items-center justify-center',
              'hover:bg-[#B35527] active:bg-[#A04B22]',
              'disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none',
              'transition-colors',
            )}
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      {/* Disclaimer */}
      <p className="text-center text-[10px] text-[#C0B0A8] pb-3 px-4">
        Sofia may occasionally make mistakes &middot; Call{' '}
        <span className="text-[#C4622D]">(212) 555-0184</span> to confirm reservations
      </p>
    </div>
  );
});
