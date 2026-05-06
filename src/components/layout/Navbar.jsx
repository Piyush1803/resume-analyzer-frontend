import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Zap, User, LogOut, HelpCircle, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import { useScrollEffect } from '../../hooks/useAnimations'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Stories', href: '#testimonials' },
]

function ChatProfileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={onClose} aria-hidden />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-52 glass-strong border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl"
          >
            {[
              { icon: User, label: 'Profile' },
              { icon: HelpCircle, label: 'Help & Support' },
              { icon: Sparkles, label: 'Workspace settings', highlight: true },
              { icon: LogOut, label: 'Sign out', danger: true },
            ].map(({ icon: Icon, label, highlight, danger }) => (
              <button
                key={label}
                type="button"
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-white/5 ${
                  danger ? 'text-red-400' : highlight ? 'text-violet-400' : 'text-slate-300'
                }`}
                onClick={onClose}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const scrollY = useScrollEffect()
  const location = useLocation()
  const isChat = location.pathname === '/chat'

  const scrolled = scrollY > 40

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isChat ? 'glass border-b border-white/8 py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 min-h-[3.25rem] sm:min-h-[3.5rem] flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center shadow-lg group-hover:shadow-violet-500/40 transition-shadow">
            <Zap size={16} className="text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight text-white">
            Resume<span className="gradient-text">Lens</span>
          </span>
        </Link>

        {!isChat && (
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-slate-400 hover:text-white transition-colors duration-200 font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {!isChat ? (
            <>
              <div className="hidden md:flex items-center gap-3">
                <Button variant="ghost" size="sm">
                  Sign in
                </Button>
                <Link to="/chat">
                  <Button size="sm">Open workspace</Button>
                </Link>
              </div>
              <button
                type="button"
                className="md:hidden text-slate-400 hover:text-white transition-colors"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="sm:hidden text-sm text-slate-400 hover:text-white font-medium">
                Home
              </Link>
              <Link to="/" className="hidden sm:block">
                <Button variant="ghost" size="sm">
                  Back to home
                </Button>
              </Link>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-violet-500/20 hover:opacity-95 transition-opacity"
                >
                  U
                </button>
                <ChatProfileMenu open={profileOpen} onClose={() => setProfileOpen(false)} />
              </div>
            </>
          )}
        </div>
      </div>

      <AnimatePresence>
        {!isChat && mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/8 px-5 sm:px-8 py-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-white transition-colors text-sm font-medium py-1"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Button variant="ghost" size="sm" className="flex-1">
                Sign in
              </Button>
              <Link to="/chat" className="flex-1">
                <Button size="sm" className="w-full">
                  Open workspace
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
