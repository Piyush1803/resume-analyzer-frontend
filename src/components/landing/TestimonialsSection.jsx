import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonials } from '../../data/dummyData'
import { useIntersectionObserver } from '../../hooks/useAnimations'

export default function TestimonialsSection() {
  const [ref, isVisible] = useIntersectionObserver(0.1)

  return (
    <section id="testimonials" className="py-20 md:py-28 lg:py-32 relative overflow-hidden">
      {/* Left glow */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 70%)' }}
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
          <div className="inline-flex items-center gap-2 glass border border-emerald-500/20 rounded-full px-4 py-1.5 text-xs text-emerald-400 uppercase tracking-wider mb-4">
            ✦ Stories
          </div>
          <h2
            className="text-4xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Built for real{' '}
            <span className="gradient-text">hiring workflows</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            How talent teams and job seekers use ResumeLens to move faster with less guesswork.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="glass rounded-2xl p-8 flex flex-col gap-5 group hover:-translate-y-1 transition-all duration-300 hover:border-white/15"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-slate-300 text-sm leading-relaxed flex-1">
                "{t.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-white/6">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.name}</div>
                  <div className="text-slate-500 text-xs">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 md:mt-20 text-center"
        >
          <p className="text-slate-600 text-sm mb-5 uppercase tracking-wider">
            Works alongside your ATS & tools
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12">
            {['Greenhouse', 'Lever', 'Workday', 'Ashby', 'BambooHR', 'Notion'].map((brand) => (
              <span
                key={brand}
                className="text-slate-600 font-semibold text-sm md:text-base hover:text-slate-400 transition-colors cursor-default"
              >
                {brand}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
