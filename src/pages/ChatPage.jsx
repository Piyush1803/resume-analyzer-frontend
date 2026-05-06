import { useState, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FileSearch, GitCompare, ListChecks } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import ChatSidebar from '../components/chat/ChatSidebar'
import ChatBubble from '../components/chat/ChatBubble'
import ChatInput from '../components/chat/ChatInput'
import { initialMessages } from '../data/dummyData'

/**
 * Centers the chat column in the main pane (not hugging the left sidebar).
 * Outer flex + inner max-width is more reliable than mx-auto alone inside grids.
 */
function ChatColumn({ children, className = '' }) {
  return (
    <div
      className={`w-full flex justify-center px-4 sm:px-6 lg:px-10 xl:px-12 ${className}`}
    >
      <div className="w-full max-w-4xl 2xl:max-w-5xl min-w-0">{children}</div>
    </div>
  )
}

const STARTER_PROMPTS = [
  {
    icon: FileSearch,
    label: 'Summarize resume strengths',
    text: 'What are the strongest parts of this resume, and what would you improve first?',
  },
  {
    icon: GitCompare,
    label: 'Compare for one role',
    text: 'I am hiring for one role — what should I look for when comparing two resumes?',
  },
  {
    icon: ListChecks,
    label: 'Shortlist checklist',
    text: 'Give me a concise checklist for shortlisting candidates from a resume screen.',
  },
]

const aiResponses = [
  `Here is a concise **resume performance** read based on what recruiters typically scan first:

**Strengths**
- Clear role titles and dates make the timeline easy to follow.
- Quantified outcomes stand out more than task-only bullets.

**Gaps to address**
- Mirror **keywords** from the job description without stuffing.
- Move the strongest win to the top third of the first page.

If you attach a specific job posting, I can map **must-have skills** to this resume line by line.`,

  `For **HR comparison**, I would score these profiles on four axes: *impact*, *role fit*, *depth*, and *communication clarity*.

**Shortlist signal**
- Prioritize candidates whose achievements tie to business outcomes, not only responsibilities.
- Watch for overlapping skill claims — validate with one targeted interview question each.

Paste two resume excerpts or bullet lists and I will give a **side-by-side** summary and a recommended order.`,

  `**Candidate coaching** — quick wins:

1. \`Lead with outcomes\` — “Increased conversion 12%” beats “Responsible for funnel.”
2. \`Skill section\` — group by domain (e.g. backend, data, leadership) for skimmability.
3. \`ATS hygiene\` — one column layout, standard headings (Experience, Education).

Want me to rewrite a specific bullet in stronger language?`,

  `**Shortlist note** you could drop into your ATS:

“This profile shows strong ownership signals and measurable delivery. Confirm depth in [skill area] with a short technical screen; communication reads clear in the summary.”

I can generate similar notes for each file once you tell me the **role level** (junior / mid / senior) and domain.`,
]

function getRandomResponse() {
  return aiResponses[Math.floor(Math.random() * aiResponses.length)]
}

export default function ChatPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [messages, setMessages] = useState(initialMessages)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)
  const empty = messages.length === 0 && !isTyping

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const handleNewConversation = () => {
    setMessages([])
    setIsTyping(false)
  }

  const handleSend = async (text) => {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: now,
    }
    setMessages((prev) => [...prev, userMsg])

    setIsTyping(true)
    const delay = 1200 + Math.random() * 1300
    await new Promise((r) => setTimeout(r, delay))

    setIsTyping(false)

    const aiMsg = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getRandomResponse(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, aiMsg])
  }

  return (
    <div className="h-svh flex flex-col bg-[#030712] overflow-hidden">
      <Navbar />
      <div className="shrink-0 h-[4.75rem] sm:h-[5.25rem]" aria-hidden="true" />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <ChatSidebar
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          onNewConversation={handleNewConversation}
        />

        <main className="flex-1 flex flex-col min-w-0 min-h-0 bg-[#0b0f1a] border-l border-white/[0.05]">
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex-1 overflow-y-auto min-h-0 overscroll-contain">
              {empty ? (
                <div className="min-h-full flex flex-col">
                  <div className="flex-1 flex flex-col items-center justify-center py-10 sm:py-14">
                    <ChatColumn>
                      <div className="text-center">
                        <h1
                          className="text-2xl sm:text-3xl font-medium text-slate-100 tracking-tight"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Where should we begin?
                        </h1>
                        <p className="text-slate-500 text-sm sm:text-base mt-4 max-w-xl mx-auto leading-relaxed">
                          Upload a resume with the attachment button, or ask about performance, fit,
                          or shortlisting — same workspace for candidates and HR.
                        </p>
                      </div>
                    </ChatColumn>
                  </div>
                </div>
              ) : (
                <ChatColumn className="py-8 pb-4">
                  <div className="space-y-8">
                    {messages.map((msg) => (
                      <ChatBubble key={msg.id} message={msg} />
                    ))}

                    <AnimatePresence>
                      {isTyping && (
                        <ChatBubble
                          message={{ id: 'typing', role: 'assistant', content: '', timestamp: '' }}
                          isTyping
                        />
                      )}
                    </AnimatePresence>

                    <div ref={messagesEndRef} />
                  </div>
                </ChatColumn>
              )}
            </div>

            <div className="shrink-0 w-full border-t border-white/[0.06] bg-[#0b0f1a]/95 backdrop-blur-md">
              <ChatColumn className="pt-5 pb-7 sm:pb-8">
                {empty && (
                  <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 mb-5 justify-center">
                    {STARTER_PROMPTS.map(({ icon: Icon, label, text }) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => handleSend(text)}
                        disabled={isTyping}
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-left text-sm text-slate-300 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.07] hover:border-white/[0.12] transition-colors disabled:opacity-50 disabled:pointer-events-none w-full sm:w-auto sm:max-w-[17.5rem]"
                      >
                        <Icon size={16} className="text-slate-500 shrink-0" />
                        <span className="leading-snug">{label}</span>
                      </button>
                    ))}
                  </div>
                )}
                <ChatInput onSend={handleSend} disabled={isTyping} />
              </ChatColumn>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
