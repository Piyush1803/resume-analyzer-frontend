import { motion, AnimatePresence } from 'framer-motion'
import { Plus, ChevronLeft, ChevronRight, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ChatSidebar({ collapsed, setCollapsed, onNewConversation }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 56 : 240 }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative h-full flex flex-col shrink-0 overflow-hidden bg-[#0d1117] border-r border-white/[0.06]"
    >
      <button
        type="button"
        onClick={() => setCollapsed(!collapsed)}
        aria-expanded={!collapsed}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className="absolute -right-3 top-5 z-20 w-6 h-6 rounded-full border border-white/10 bg-[#141922] flex items-center justify-center text-slate-500 hover:text-slate-300 hover:border-white/20 transition-colors shadow-lg"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      <div className="p-3 border-b border-white/[0.06]">
        <AnimatePresence mode="wait">
          {!collapsed ? (
            <motion.div
              key="expanded"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="flex items-center gap-2 min-w-0"
            >
              <Link to="/" className="flex items-center gap-2 flex-1 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shrink-0">
                  <Zap size={14} className="text-white" />
                </div>
                <span className="font-semibold text-sm text-slate-200 truncate">
                  Resume<span className="gradient-text-purple">Lens</span>
                </span>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              key="collapsed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <Link to="/" title="Home" className="block">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                  <Zap size={14} className="text-white" />
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="p-2">
        <button
          type="button"
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-200 bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.1] hover:border-white/[0.12] transition-colors ${collapsed ? 'justify-center px-2' : ''}`}
          onClick={onNewConversation}
        >
          <Plus size={17} className="shrink-0 text-slate-400" />
          {!collapsed && <span>New chat</span>}
        </button>
      </div>
    </motion.aside>
  )
}
