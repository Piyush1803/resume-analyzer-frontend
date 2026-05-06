import { motion } from 'framer-motion'
import { FeatureCard } from '../ui/Card'
import { features } from '../../data/dummyData'
import { useIntersectionObserver } from '../../hooks/useAnimations'

export default function FeaturesSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1)

  return (
    <section id="features" className="py-20 md:py-28 lg:py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)',
        }}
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
          className="text-center mb-16 md:mb-20 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 glass border border-violet-500/20 rounded-full px-4 py-1.5 text-xs text-violet-400 uppercase tracking-wider mb-4">
            ✦ Platform
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            One product for{' '}
            <span className="gradient-text">candidates & HR</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Upload resumes, ask questions in chat, and turn unstructured CVs into decisions you can
            explain — whether you are job hunting or hiring.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <FeatureCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
