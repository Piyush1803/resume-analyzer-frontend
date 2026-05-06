import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles, ChevronDown } from 'lucide-react'
import ParticleField from '../three/ParticleField'
import Button from '../ui/Button'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030712]">
      <div className="absolute inset-0 z-0">
        <ParticleField />
      </div>

      <div
        className="absolute inset-0 z-1 bg-radial-gradient pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(139,92,246,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="absolute inset-0 z-1 grid-bg opacity-40 pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-5 sm:px-8 lg:px-12 max-w-5xl mx-auto"
      >
        <motion.div variants={itemVariants} className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 glass border border-violet-500/30 rounded-full px-4 py-2 text-sm">
            <Sparkles size={14} className="text-violet-400" />
            <span className="text-violet-300 font-medium">HR & candidate workspace</span>
            <span className="text-slate-500">—</span>
            <span className="text-slate-400">Resume intelligence in one place</span>
          </div>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] mb-6"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          <span className="text-white">Smarter hiring starts</span>
          <br />
          <span className="gradient-text">with the resume</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Candidates upload their CV and see performance-style feedback. HR teams upload applicant
          resumes, compare profiles, and shortlist with clear, consistent rationale — all through a
          single conversational workspace.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to="/chat">
            <Button
              size="lg"
              className="pulse-glow group text-base font-semibold"
              icon={<ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            >
              Open workspace
            </Button>
          </Link>
          <Button variant="secondary" size="lg" className="text-base">
            View product tour
          </Button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-14 flex flex-wrap justify-center gap-8 md:gap-12"
        >
          {[
            { value: '2 roles', label: 'Candidate & HR' },
            { value: 'ATS-aware', label: 'Keyword alignment' },
            { value: 'Compare', label: 'Side-by-side reviews' },
            { value: 'Shortlist', label: 'Notes you can reuse' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">{value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-600 uppercase tracking-wider">Scroll to explore</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown size={18} className="text-slate-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
