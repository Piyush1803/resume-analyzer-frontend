import { motion } from 'framer-motion'

export default function Card({
  children,
  className = '',
  hover = true,
  glow,
  onClick,
  ...props
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      onClick={onClick}
      className={`glass rounded-2xl p-6 transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={glow ? { '--glow-color': glow } : {}}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function FeatureCard({ icon, title, description, color, glow }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-2xl p-8 group cursor-default transition-all duration-300 relative overflow-hidden"
      style={{
        '--hover-glow': glow,
      }}
    >
      {/* Background gradient on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
      
      {/* Animated border glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ boxShadow: `inset 0 0 0 1px ${glow}` }}
      />

      <div className="relative z-10">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
          {icon}
        </div>
        <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
          {description}
        </p>
      </div>
    </motion.div>
  )
}
