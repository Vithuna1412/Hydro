import React, { useState, useEffect, useRef } from 'react';
import {
  Bot, Plus, Trash2, User, Sparkles, Copy, Check, CornerDownLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { api } from '../services/api';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface Session {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
}

const ChatSidebar = ({ sessions, activeId, onSelect, onNew, onDelete }: any) => (
  <motion.div 
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    className="w-64 h-full flex flex-col shrink-0"
    style={{
      background: '#ffffff',
      borderRight: '1px solid var(--border-main)',
    }}>
    <div className="p-4">
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onNew}
        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all"
        style={{
          background: 'var(--gradient-main)',
          color: 'white',
          boxShadow: 'var(--shadow-blue)',
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-sm)',
          fontWeight: '600',
        }}
      >
        <Plus size={15} />
        New Chat
      </motion.button>
    </div>

    <div className="flex-1 overflow-y-auto px-2 pb-4">
      <div className="text-label px-3 py-2" style={{ color: 'var(--text-tertiary)' }}>
        Recent Conversations
      </div>
      {sessions.length === 0 && (
        <div className="text-center text-xs py-6 italic" style={{ color: 'var(--text-tertiary)' }}>
          No chat history yet
        </div>
      )}
      {sessions.map((session: Session) => (
        <motion.div
          key={session.id}
          whileHover={{ x: 4 }}
          onClick={() => onSelect(session.id)}
          className="group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all text-sm mb-1"
          style={activeId === session.id
            ? { background: 'var(--gradient-soft)', border: '1px solid var(--border-main)', color: 'var(--primary)', fontWeight: 600 }
            : { color: 'var(--text-secondary)', border: '1px solid transparent' }
          }
        >
          <span className="truncate flex-1">{session.title}</span>
          <Trash2
            size={13}
            className="opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
            onClick={(e) => { e.stopPropagation(); onDelete(session.id); }}
          />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

const MessageBubble = ({ msg }: { msg: Message }) => {
  const [copied, setCopied] = useState(false);
  const isBot = msg.role === 'assistant';

  const copyToClipboard = () => {
    navigator.clipboard.writeText(msg.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-4 mb-6 ${isBot ? '' : 'flex-row-reverse'}`}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{
          background: isBot ? 'var(--gradient-main)' : 'var(--gradient-accent)',
          boxShadow: isBot ? 'var(--shadow-blue)' : 'var(--shadow-cyan)',
        }}
      >
        {isBot ? <Bot size={18} className="text-white" /> : <User size={18} className="text-white" />}
      </div>

      <div className={`flex-1 ${isBot ? '' : 'flex justify-end'}`}>
        <div
          className="inline-block max-w-2xl px-4 py-3 rounded-2xl relative group"
          style={{
            background: isBot ? 'white' : 'var(--gradient-soft)',
            border: '1px solid var(--border-main)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          {isBot ? (
            <div className="prose prose-sm max-w-none" style={{ color: 'var(--text-main)' }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
            </div>
          ) : (
            <p className="text-sm" style={{ color: 'var(--text-main)' }}>{msg.content}</p>
          )}

          <button
            onClick={copyToClipboard}
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg"
            style={{ background: 'var(--bg-hover)' }}
          >
            {copied ? <Check size={12} style={{ color: 'var(--success)' }} /> : <Copy size={12} style={{ color: 'var(--text-tertiary)' }} />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const AIAssistant = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem('ai_sessions');
    if (stored) {
      const parsed = JSON.parse(stored);
      setSessions(parsed);
      if (parsed.length > 0) setActiveSessionId(parsed[0].id);
    } else {
      createNewSession();
    }
  }, []);

  useEffect(() => {
    if (sessions.length > 0) {
      localStorage.setItem('ai_sessions', JSON.stringify(sessions));
    }
  }, [sessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [sessions, activeSessionId]);

  const createNewSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      title: `Chat ${sessions.length + 1}`,
      messages: [],
      createdAt: Date.now(),
    };
    setSessions([newSession, ...sessions]);
    setActiveSessionId(newSession.id);
  };

  const deleteSession = (id: string) => {
    const updated = sessions.filter(s => s.id !== id);
    setSessions(updated);
    if (activeSessionId === id) {
      setActiveSessionId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const activeSession = sessions.find(s => s.id === activeSessionId);

  const handleSend = async () => {
    if (!input.trim() || !activeSession) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...activeSession.messages, userMsg];
    setSessions(sessions.map(s => s.id === activeSessionId ? { ...s, messages: updatedMessages, title: s.messages.length === 0 ? input.trim().slice(0, 30) : s.title } : s));
    setInput('');
    setStreaming(true);

    try {
      const response = await api.queryAI('water resource analysis', input.trim());
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.answer || 'Sorry, I could not process that.',
        timestamp: Date.now(),
      };

      setSessions(sessions.map(s =>
        s.id === activeSessionId ? { ...s, messages: [...updatedMessages, botMsg] } : s
      ));
    } catch (err) {
      console.error(err);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'Connection error. Please try again.',
        timestamp: Date.now(),
      };
      setSessions(sessions.map(s =>
        s.id === activeSessionId ? { ...s, messages: [...updatedMessages, errorMsg] } : s
      ));
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="flex h-full" style={{ background: 'var(--bg-main)' }}>
      <ChatSidebar
        sessions={sessions}
        activeId={activeSessionId}
        onSelect={setActiveSessionId}
        onNew={createNewSession}
        onDelete={deleteSession}
      />

      <div className="flex-1 flex flex-col h-full">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-8 py-5 border-b"
          style={{
            background: 'white',
            borderBottom: '1px solid var(--border-main)',
            boxShadow: 'var(--shadow-xs)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)' }}>
              <Sparkles size={20} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                AI Assistant
              </h1>
              <p className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                Powered by advanced water intelligence models
              </p>
            </div>
          </div>
        </motion.div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {!activeSession || activeSession.messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full text-center"
            >
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: 'var(--gradient-soft)' }}>
                <Bot size={40} style={{ color: 'var(--primary)' }} />
              </div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-main)' }}>
                Welcome to AI Assistant
              </h2>
              <p className="text-sm max-w-md mb-6" style={{ color: 'var(--text-secondary)' }}>
                Ask me anything about water resources, groundwater data, risk analysis, or regional water management insights.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
                {[
                  "What's the groundwater status in Maharashtra?",
                  "Explain water risk assessment methodology",
                  "Show me rainfall trends for 2023",
                  "What districts are critically over-exploited?"
                ].map((suggestion, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setInput(suggestion)}
                    className="px-4 py-3 rounded-xl text-left text-sm transition-all"
                    style={{
                      background: 'white',
                      border: '1px solid var(--border-main)',
                      color: 'var(--text-secondary)',
                      boxShadow: 'var(--shadow-xs)',
                    }}
                  >
                    {suggestion}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          ) : (
            <div>
              {activeSession.messages.map(msg => (
                <MessageBubble key={msg.id} msg={msg} />
              ))}
              {streaming && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex gap-4 mb-6"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'var(--gradient-main)', boxShadow: 'var(--shadow-blue)' }}>
                    <Bot size={18} className="text-white" />
                  </div>
                  <div className="flex items-center gap-2 px-4 py-3 rounded-2xl"
                    style={{ background: 'white', border: '1px solid var(--border-main)' }}>
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{ background: 'var(--primary)' }}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
                        />
                      ))}
                    </div>
                    <span className="text-xs ml-2" style={{ color: 'var(--text-tertiary)' }}>Thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="px-8 py-5 border-t"
          style={{
            background: 'white',
            borderTop: '1px solid var(--border-main)',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <div className="flex gap-3 max-w-4xl mx-auto">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Ask about water resources, risk analysis, or regional data..."
              disabled={streaming}
              className="flex-1 px-4 py-3 rounded-xl border transition-all text-sm"
              style={{
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-main)',
                color: 'var(--text-main)',
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSend}
              disabled={!input.trim() || streaming}
              className="px-5 py-3 rounded-xl flex items-center gap-2 transition-all"
              style={{
                background: input.trim() && !streaming ? 'var(--gradient-main)' : 'var(--bg-hover)',
                color: input.trim() && !streaming ? 'white' : 'var(--text-tertiary)',
                boxShadow: input.trim() && !streaming ? 'var(--shadow-blue)' : 'none',
              }}
            >
              <CornerDownLeft size={16} />
              <span className="text-sm font-semibold">Send</span>
            </motion.button>
          </div>
          <p className="text-xs text-center mt-3" style={{ color: 'var(--text-tertiary)' }}>
            AI responses are generated based on available water data and may require verification
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default AIAssistant;
