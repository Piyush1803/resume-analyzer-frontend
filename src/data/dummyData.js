/** Start with an empty thread; greeting is shown in the UI (ChatGPT-style). */
export const initialMessages = []

export const features = [
  {
    icon: '📄',
    title: 'Resume upload & parsing',
    description:
      'Candidates and recruiters upload PDFs or documents and get structured insights — skills, experience, and gaps — in seconds.',
    color: 'from-violet-500/20 to-fuchsia-500/20',
    glow: 'rgba(139, 92, 246, 0.3)',
  },
  {
    icon: '📊',
    title: 'Performance metrics',
    description:
      'See clarity scores, keyword alignment, and readability hints so candidates know how strong their resume looks before they apply.',
    color: 'from-cyan-500/20 to-blue-500/20',
    glow: 'rgba(6, 182, 212, 0.3)',
  },
  {
    icon: '⚖️',
    title: 'Compare & shortlist',
    description:
      'HR can stack-rank profiles, compare side by side, and capture notes to move faster from longlist to shortlist.',
    color: 'from-emerald-500/20 to-teal-500/20',
    glow: 'rgba(16, 185, 129, 0.3)',
  },
  {
    icon: '🔒',
    title: 'Role-aware & private',
    description:
      'Tie analysis to job descriptions when you paste them in chat. Built with privacy-minded defaults for sensitive hiring data.',
    color: 'from-amber-500/20 to-orange-500/20',
    glow: 'rgba(245, 158, 11, 0.3)',
  },
  {
    icon: '💬',
    title: 'Conversational Q&A',
    description:
      'Ask follow-ups in plain language — “Why is this weak for product roles?” or “Summarize this candidate in five bullets.”',
    color: 'from-pink-500/20 to-rose-500/20',
    glow: 'rgba(236, 72, 153, 0.3)',
  },
  {
    icon: '🎯',
    title: 'Actionable next steps',
    description:
      'Get concrete edits, interview themes, and red-flag checks instead of generic AI filler.',
    color: 'from-indigo-500/20 to-violet-500/20',
    glow: 'rgba(99, 102, 241, 0.3)',
  },
]

export const steps = [
  {
    number: '01',
    title: 'Choose your path',
    description:
      'Sign in as a candidate to improve your own resume, or as HR to review and compare applicant files.',
  },
  {
    number: '02',
    title: 'Upload resumes',
    description:
      'Attach PDFs or documents in the chat. Add a job description for role-specific scoring when you want tighter alignment.',
  },
  {
    number: '03',
    title: 'Review insights',
    description:
      'Read structured feedback: strengths, risks, skill coverage, and suggested interview topics.',
  },
  {
    number: '04',
    title: 'Act & shortlist',
    description:
      'Candidates iterate on their CV; recruiters export notes and build a shortlist with clear rationale.',
  },
]

export const testimonials = [
  {
    name: 'Priya N.',
    role: 'Talent lead, Series B SaaS',
    avatar: 'PN',
    color: 'from-purple-500 to-violet-500',
    quote:
      'We replaced a messy spreadsheet with ResumeLens for first-screen resumes. Compare mode alone saved us hours every hiring round.',
    rating: 5,
  },
  {
    name: 'Jordan M.',
    role: 'Software engineer (job seeker)',
    avatar: 'JM',
    color: 'from-cyan-500 to-blue-500',
    quote:
      'The performance breakdown showed me exactly which bullets were weak. I rewrote two sections and started getting more callbacks.',
    rating: 5,
  },
  {
    name: 'Elena R.',
    role: 'HR business partner',
    avatar: 'ER',
    color: 'from-emerald-500 to-teal-500',
    quote:
      'Shortlisting with consistent criteria is finally easy. The assistant flags overlap between candidates so we do not duplicate interviews.',
    rating: 5,
  },
]
