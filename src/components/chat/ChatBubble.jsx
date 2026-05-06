import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

function renderContent(content) {
  if (!content) return null

  const lines = content.split('\n')
  const result = []
  let listItems = []

  const flushList = () => {
    if (listItems.length > 0) {
      result.push(
        <ul
          key={`list-${result.length}`}
          className="my-3 pl-5 space-y-1.5 text-[15px] leading-relaxed list-disc marker:text-violet-400/90 text-slate-300"
        >
          {listItems.map((item, i) => (
            <li key={i} className="pl-0.5">
              {formatInline(item)}
            </li>
          ))}
        </ul>
      )
      listItems = []
    }
  }

  lines.forEach((line, i) => {
    if (line.startsWith('**') && line.endsWith('**') && !line.includes('**', 2)) {
      flushList()
      result.push(
        <p key={i} className="font-semibold text-slate-100 text-[15px] mt-4 mb-1 first:mt-0">
          {line.replace(/\*\*/g, '')}
        </p>
      )
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      listItems.push(line.slice(2))
    } else if (line === '') {
      flushList()
      result.push(<div key={i} className="h-2" />)
    } else {
      flushList()
      result.push(
        <p key={i} className="text-[15px] leading-relaxed text-slate-300">
          {formatInline(line)}
        </p>
      )
    }
  })

  flushList()
  return result
}

function formatInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="text-slate-100 font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="text-violet-300/90 italic">
          {part.slice(1, -1)}
        </em>
      )
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded-md bg-white/[0.08] text-cyan-300/90 font-mono text-[13px]"
        >
          {part.slice(1, -1)}
        </code>
      )
    }
    return part
  })
}

export default function ChatBubble({ message, isTyping = false }) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex justify-end group"
      >
        <div className="max-w-[85%] sm:max-w-[75%]">
          <div className="rounded-3xl px-4 py-3 bg-white/[0.1] border border-white/[0.08] text-slate-100 text-[15px] leading-relaxed">
            {message.content}
          </div>
          {message.timestamp ? (
            <span className="block text-right text-[11px] text-slate-600 mt-1.5 px-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {message.timestamp}
            </span>
          ) : null}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="flex gap-4 group"
    >
      <div className="shrink-0 pt-0.5">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-600/90 to-cyan-600/80 flex items-center justify-center border border-white/10">
          <Zap size={14} className="text-white" />
        </div>
      </div>

      <div className="flex-1 min-w-0 pt-0.5">
        {isTyping ? (
          <div className="dot-pulse py-2">
            <span />
            <span />
            <span />
          </div>
        ) : (
          <div className="text-[15px] leading-relaxed">{renderContent(message.content)}</div>
        )}
        {message.timestamp ? (
          <span className="text-[11px] text-slate-600 mt-2 block opacity-0 group-hover:opacity-100 transition-opacity">
            {message.timestamp}
          </span>
        ) : null}
      </div>
    </motion.div>
  )
}
