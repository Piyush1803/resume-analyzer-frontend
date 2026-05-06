import { Zap, Globe, MessageSquare, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const footerLinks = {
  Product: ['Features', 'Workspace', 'Security', 'Changelog'],
  Resources: ['Resume tips', 'Hiring guides', 'API', 'Status'],
  Company: ['About', 'Blog', 'Careers', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'DPA'],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#030712]">
      <div className="w-full max-w-6xl xl:max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 lg:gap-12 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center">
                <Zap size={16} className="text-white" />
              </div>
              <span className="font-bold text-lg text-white">
                Resume<span className="gradient-text">Lens</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-5 max-w-xs sm:max-w-sm">
              Resume intelligence for candidates and HR — upload, analyze, compare, and shortlist in
              one workspace.
            </p>
            <div className="flex gap-3">
              {[Globe, MessageSquare, Share2].map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  className="w-8 h-8 rounded-lg glass flex items-center justify-center text-slate-500 hover:text-white hover:border-violet-400/40 transition-all duration-200"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-sm font-semibold mb-4">{category}</h4>
              <ul className="space-y-2.5 list-none m-0 p-0">
                {links.map((link) => (
                  <li key={link} className="m-0 p-0">
                    <a
                      href="#"
                      className="text-slate-500 text-sm hover:text-slate-300 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">© 2026 ResumeLens. All rights reserved.</p>
          <p className="text-slate-700 text-xs">Hiring decisions belong to people — we surface signal.</p>
        </div>
      </div>
    </footer>
  )
}
