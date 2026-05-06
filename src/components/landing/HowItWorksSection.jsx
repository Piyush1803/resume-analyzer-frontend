import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { steps } from '../../data/dummyData'
import { useIntersectionObserver } from '../../hooks/useAnimations'
import { ArrowRight } from 'lucide-react'

export default function HowItWorksSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1)

  return (
    <section id="how-it-works" className="py-20 md:py-28 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.07) 0%, transparent 70%)' }}
      />

      <div
        className="w-full max-w-6xl xl:max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16"
        ref={ref}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-24 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 glass border border-cyan-500/20 rounded-full px-4 py-1.5 text-xs text-cyan-400 uppercase tracking-wider mb-4">
            ✦ Process
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            From upload to{' '}
            <span className="gradient-text">shortlist</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            The same four steps work for a candidate polishing a CV or a recruiter triaging a stack
            of applicants.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-violet-500/0 via-violet-500/40 to-cyan-500/0" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-8 text-center group hover:border-violet-500/30 transition-all duration-300">
                {/* Step number */}
                <div className="relative inline-flex items-center justify-center mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 border border-violet-500/30 flex items-center justify-center group-hover:border-violet-400/50 transition-all duration-300">
                    <span
                      className="text-2xl font-black gradient-text"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      {step.number}
                    </span>
                  </div>
                </div>

                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>

              {/* Arrow between steps */}
              {i < steps.length - 1 && (
                <div className="hidden lg:flex absolute -right-3 top-10 z-10 items-center justify-center w-6 h-6">
                  <ArrowRight size={14} className="text-slate-600" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 md:mt-20 glass rounded-2xl p-8 md:p-10 lg:p-12 flex flex-col md:flex-row items-center justify-center md:justify-between gap-8 text-center md:text-left"
        >
          <div className="max-w-xl md:max-w-md lg:max-w-lg">
            <h3 className="text-white font-bold text-xl mb-2">Try the workspace</h3>
            <p className="text-slate-400 text-sm md:text-base leading-relaxed">
              Open the chat, attach a resume, and ask for a performance summary or a comparison.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center md:justify-end shrink-0">
            <Link
              to="/chat"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-sm hover:from-violet-500 hover:to-cyan-400 transition-all hover:shadow-lg hover:shadow-violet-500/25 hover:-translate-y-0.5 text-center"
            >
              Open workspace
            </Link>
            <a
              href="#features"
              className="px-6 py-3 rounded-xl glass border border-white/10 text-slate-300 font-semibold text-sm hover:border-violet-400/30 hover:text-white transition-all text-center"
            >
              See features
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
