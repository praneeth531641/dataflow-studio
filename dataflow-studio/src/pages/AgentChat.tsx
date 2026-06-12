import { useState, useRef, useEffect } from 'react'
import { Send, Zap, CheckCircle, ChevronRight } from 'lucide-react'
import { chatMessages } from '../data/dummy'
import clsx from 'clsx'

type Message = {
  id: string
  role: 'agent' | 'user'
  text: string
  time: string
  confidence?: number
  actions?: string[]
  sql?: string
}

export default function AgentChat() {
  const [messages, setMessages] = useState<Message[]>(chatMessages)
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  function sendMessage() {
    if (!input.trim()) return
    const userMsg: Message = {
      id: `u${Date.now()}`,
      role: 'user',
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(m => [...m, userMsg])
    setInput('')
    setThinking(true)

    setTimeout(() => {
      const agentMsg: Message = {
        id: `a${Date.now()}`,
        role: 'agent',
        text: "I've analysed your request. Let me introspect the relevant schemas and build a plan. I'll have a proposal ready in a moment — this is a demo, so responses are simulated.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidence: 81,
        actions: ['Approve', 'Modify', 'Cancel'],
      }
      setMessages(m => [...m, agentMsg])
      setThinking(false)
    }, 1500)
  }

  const suggestions = [
    'Why did Product Catalog Sync fail?',
    'Create a mart for top customers by LTV',
    'Show me schema for Orders DB',
    'Add retry logic to all pipelines',
  ]

  return (
    <div className="flex h-full">
      {/* Main chat */}
      <div className="flex-1 flex flex-col h-screen">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-800 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-600/20 flex items-center justify-center">
            <Zap size={15} className="text-violet-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-white">DataFlow AI Agent</div>
            <div className="text-xs text-emerald-400 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
              Active · GPT-4o
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.map(msg => (
            <div key={msg.id} className={clsx('flex gap-3', msg.role === 'user' && 'justify-end')}>
              {msg.role === 'agent' && (
                <div className="w-7 h-7 rounded-full bg-violet-600/30 flex items-center justify-center shrink-0 mt-1">
                  <Zap size={12} className="text-violet-400" />
                </div>
              )}
              <div className={clsx('max-w-xl space-y-2', msg.role === 'user' && 'items-end flex flex-col')}>
                <div className={clsx(
                  'rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                  msg.role === 'agent'
                    ? 'bg-gray-800 text-gray-200 rounded-tl-sm'
                    : 'bg-violet-600 text-white rounded-tr-sm'
                )}>
                  {msg.text.split('\n').map((line, i) => (
                    <span key={i}>{line}{i < msg.text.split('\n').length - 1 && <br />}</span>
                  ))}
                </div>

                {/* SQL block */}
                {msg.sql && (
                  <div className="bg-gray-950 border border-gray-700 rounded-lg p-3 w-full">
                    <div className="text-xs text-gray-500 mb-1.5 font-mono uppercase">Generated SQL</div>
                    <pre className="text-xs text-emerald-300 font-mono overflow-x-auto whitespace-pre-wrap">{msg.sql}</pre>
                  </div>
                )}

                {/* Confidence */}
                {msg.confidence !== undefined && (
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-500">Confidence:</div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-24 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className={clsx('h-full rounded-full', msg.confidence >= 85 ? 'bg-emerald-500' : msg.confidence >= 65 ? 'bg-amber-500' : 'bg-red-500')}
                          style={{ width: `${msg.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">{msg.confidence}%</span>
                    </div>
                  </div>
                )}

                {/* Action buttons */}
                {msg.actions && (
                  <div className="flex gap-2 flex-wrap">
                    {msg.actions.map(a => (
                      <button key={a} className={clsx(
                        'px-3 py-1 rounded-lg text-xs font-medium border transition-colors',
                        a === 'Approve' || a === 'Approve & Run' || a === 'Retry now'
                          ? 'bg-emerald-600/20 border-emerald-600/40 text-emerald-400 hover:bg-emerald-600/30'
                          : a === 'Cancel'
                          ? 'bg-red-600/10 border-red-600/30 text-red-400 hover:bg-red-600/20'
                          : 'bg-gray-700 border-gray-600 text-gray-300 hover:bg-gray-600'
                      )}>
                        {(a === 'Approve' || a === 'Approve & Run') && <CheckCircle size={10} className="inline mr-1" />}
                        {a}
                      </button>
                    ))}
                  </div>
                )}

                <div className="text-xs text-gray-600">{msg.time}</div>
              </div>
            </div>
          ))}

          {/* Thinking indicator */}
          {thinking && (
            <div className="flex gap-3">
              <div className="w-7 h-7 rounded-full bg-violet-600/30 flex items-center justify-center shrink-0">
                <Zap size={12} className="text-violet-400" />
              </div>
              <div className="bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="px-6 pb-2 flex gap-2 flex-wrap">
          {suggestions.map(s => (
            <button
              key={s}
              onClick={() => setInput(s)}
              className="text-xs text-gray-400 border border-gray-700 rounded-full px-3 py-1 hover:border-violet-500/50 hover:text-violet-400 transition-colors flex items-center gap-1"
            >
              <ChevronRight size={10} />
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="px-6 pb-6">
          <div className="flex items-center gap-3 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus-within:border-violet-500/50 transition-colors">
            <input
              className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none"
              placeholder="Ask the agent to build a pipeline, fix an error, or explore your data..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
            />
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-8 h-8 bg-violet-600 hover:bg-violet-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg flex items-center justify-center transition-colors"
            >
              <Send size={13} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Side panel — agent capabilities */}
      <div className="w-64 border-l border-gray-800 bg-gray-900/50 p-4 space-y-4">
        <div className="text-xs font-medium text-gray-400 uppercase tracking-wider">Agent Capabilities</div>
        {[
          { title: 'Schema Introspection', desc: 'Auto-discover tables, columns, types, and relationships' },
          { title: 'Pipeline Generation', desc: 'Design ETL/ELT DAGs from natural language' },
          { title: 'SQL Transform Writer', desc: 'Generate dbt-compatible SQL transforms' },
          { title: 'Quality Rules', desc: 'Auto-generate data quality tests' },
          { title: 'Self-Healing', desc: 'Detect and fix pipeline failures automatically' },
          { title: 'Web Extraction', desc: 'Scrape and structure data from websites and APIs' },
        ].map(c => (
          <div key={c.title} className="bg-gray-800/50 rounded-lg p-3 border border-gray-800">
            <div className="text-xs font-medium text-gray-200 mb-0.5">{c.title}</div>
            <div className="text-xs text-gray-500">{c.desc}</div>
          </div>
        ))}

        <div className="pt-2 border-t border-gray-800">
          <div className="text-xs text-gray-500 mb-2">Active Model</div>
          <div className="bg-violet-600/10 border border-violet-600/30 rounded-lg p-2 text-xs text-violet-300 font-mono">GPT-4o</div>
        </div>
      </div>
    </div>
  )
}
