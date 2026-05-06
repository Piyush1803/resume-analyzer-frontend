import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Paperclip, Mic, X, Loader2 } from 'lucide-react'

export default function ChatInput({ onSend, disabled = false }) {
  const [value, setValue] = useState('')
  const [attachedFile, setAttachedFile] = useState(null)
  const textareaRef = useRef(null)
  const fileInputRef = useRef(null)

  const handleSubmit = (e) => {
    e?.preventDefault()
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
    setAttachedFile(null)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleTextareaChange = (e) => {
    setValue(e.target.value)
    const ta = e.target
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 160) + 'px'
  }

  return (
    <div className="w-full">
      <AnimatePresence>
        {attachedFile && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-3"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs text-slate-400">
              <Paperclip size={12} />
              <span className="max-w-[200px] truncate">{attachedFile.name}</span>
              <button
                type="button"
                onClick={() => setAttachedFile(null)}
                className="text-slate-500 hover:text-slate-300 transition-colors ml-1"
              >
                <X size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="rounded-[28px] border border-white/[0.1] bg-[#141922] shadow-[0_0_0_1px_rgba(255,255,255,0.03)_inset] focus-within:border-violet-500/35 focus-within:shadow-[0_0_0_3px_rgba(139,92,246,0.12)] transition-all duration-200">
        <div className="flex items-end gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-colors"
            title="Attach file"
          >
            <Paperclip size={18} />
          </button>
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={(e) => setAttachedFile(e.target.files?.[0] || null)}
          />

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleTextareaChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything…"
            disabled={disabled}
            rows={1}
            className="flex-1 bg-transparent text-[15px] text-slate-200 placeholder:text-slate-600 resize-none outline-none leading-6 max-h-40 overflow-y-auto py-2 min-h-[44px] disabled:opacity-50"
            style={{ scrollbarWidth: 'thin' }}
          />

          <button
            type="button"
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-300 hover:bg-white/[0.06] transition-colors"
            title="Voice input"
          >
            <Mic size={18} />
          </button>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={handleSubmit}
            disabled={!value.trim() || disabled}
            className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
              value.trim() && !disabled
                ? 'bg-slate-100 text-[#0b0f1a] hover:bg-white'
                : 'bg-white/[0.06] text-slate-600 cursor-not-allowed'
            }`}
          >
            {disabled ? (
              <Loader2 size={18} className="animate-spin text-slate-400" />
            ) : (
              <Send size={17} className="translate-x-px" />
            )}
          </motion.button>
        </div>
      </div>

      <p className="text-center text-[11px] text-slate-600 mt-3 px-2 leading-relaxed">
        ResumeLens offers guidance only — verify hiring decisions independently.
        <span className="text-slate-700 mx-2">·</span>
        <span className="text-slate-600">Enter to send, Shift+Enter for newline</span>
      </p>
    </div>
  )
}
