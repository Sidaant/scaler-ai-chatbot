'use client';

import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Send, Menu, Sparkles } from 'lucide-react';
import styles from './page.module.css';
import { PERSONAS, PersonaId, Message } from './types';

export default function ChatPage() {
  const [activePersona, setActivePersona] = useState<PersonaId>('anshuman');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const persona = PERSONAS[activePersona];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handlePersonaChange = (id: PersonaId) => {
    setActivePersona(id);
    setMessages([]);
    setSidebarOpen(false);
    setInput('');
  };

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [input]);

  const handleSubmit = async (e?: React.FormEvent, suggestionText?: string) => {
    e?.preventDefault();
    
    const textToSend = suggestionText || input.trim();
    if (!textToSend || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          personaId: activePersona,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch response');
      }

      const data = await response.json();
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please check my API key configuration or try again later.",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={styles.container} style={{ '--active-color': persona.color } as React.CSSProperties}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.logo}>
          <Sparkles size={24} />
          Scaler AI Mentors
        </div>
        
        <div className={styles.sidebarTitle}>Choose your mentor</div>
        <div className={styles.personaList}>
          {(Object.keys(PERSONAS) as PersonaId[]).map((id) => (
            <button
              key={id}
              className={`${styles.personaBtn} ${activePersona === id ? styles.personaBtnActive : ''}`}
              onClick={() => handlePersonaChange(id)}
            >
              <div 
                className={styles.avatar} 
                style={{ backgroundColor: PERSONAS[id].color }}
              >
                {PERSONAS[id].name.charAt(0)}
              </div>
              <div className={styles.personaInfo}>
                <span className={styles.personaName}>{PERSONAS[id].name}</span>
                <span className={styles.personaTitle}>{PERSONAS[id].title}</span>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <button 
            className={styles.mobileMenuBtn} 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>
          <div className={styles.headerInfo}>
            <div 
              className={styles.avatar} 
              style={{ backgroundColor: persona.color, width: '32px', height: '32px', fontSize: '1rem' }}
            >
              {persona.name.charAt(0)}
            </div>
            <div>
              <div style={{ fontWeight: 600 }}>{persona.name}</div>
            </div>
          </div>
        </header>

        {/* Chat Messages */}
        <div className={styles.chatContainer}>
          {messages.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={`${styles.emptyStateIcon} animate-float`}>
                <Sparkles size={32} />
              </div>
              <h2>Hi, I'm {persona.name.split(' ')[0]}</h2>
              <p>What would you like to discuss today?</p>
              
              <div className={styles.suggestions}>
                {persona.suggestions.map((suggestion, index) => (
                  <button
                    key={index}
                    className={`${styles.suggestionChip} animate-slide-up`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => handleSubmit(undefined, suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`${styles.messageWrapper} ${msg.role === 'user' ? styles.messageUser : styles.messageAssistant} animate-slide-up`}
                >
                  <div className={styles.message}>
                    {msg.role === 'user' ? (
                      msg.content
                    ) : (
                      <ReactMarkdown 
                        className="markdown-body"
                        remarkPlugins={[remarkGfm]}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className={`${styles.messageWrapper} ${styles.messageAssistant}`}>
                  <div className={styles.typingIndicator}>
                    <div className={styles.dot}></div>
                    <div className={styles.dot}></div>
                    <div className={styles.dot}></div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Form */}
        <div className={styles.inputContainer}>
          <form onSubmit={handleSubmit} className={styles.inputForm}>
            <textarea
              ref={textareaRef}
              className={styles.textarea}
              placeholder={`Message ${persona.name}...`}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button 
              type="submit" 
              className={styles.sendBtn}
              disabled={!input.trim() || isLoading}
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
