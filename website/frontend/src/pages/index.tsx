import React, { useState, useRef, useEffect } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

function Home() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "👋 Hi! I'm Farida Bot. Ask me anything about Physical AI, Robotics, or the content in this book!",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      // Use Vercel API proxy to avoid CORS issues
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: data.response || 'Sorry, I could not process your request.',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: '⚠️ Unable to connect to the backend. Please try again later.',
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: '❌ Error connecting to the backend. Please check your connection.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <Layout
      title="Farida Bot - AI-Powered Learning"
      description="Learn Physical AI & Humanoid Robotics with AI assistance">

      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              Master <span className={styles.gradient}>Physical AI</span> & Robotics
            </h1>
            <p className={styles.heroSubtitle}>
              Learn from comprehensive guides with AI-powered assistance. Ask Farida Bot anything!
            </p>
            <div className={styles.heroButtons}>
              <a href={useBaseUrl('/docs')} className={`${styles.btn} ${styles.btnPrimary}`}>
                📚 Start Learning
              </a>
              <button
                onClick={() => setChatOpen(true)}
                className={`${styles.btn} ${styles.btnSecondary}`}
              >
                💬 Chat with AI
              </button>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.robotIcon}>🤖</div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className={styles.features}>
        <h2 className={styles.sectionTitle}>Why Choose Farida Bot?</h2>
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🧠</div>
            <h3>AI-Powered Learning</h3>
            <p>Get instant answers to your questions about robotics and AI concepts</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>📖</div>
            <h3>Comprehensive Content</h3>
            <p>14 detailed chapters covering everything from basics to advanced topics</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>⚡</div>
            <h3>Interactive Learning</h3>
            <p>Learn at your own pace with interactive examples and explanations</p>
          </div>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>🔧</div>
            <h3>Practical Knowledge</h3>
            <p>Real-world applications and hands-on guidance for robotics projects</p>
          </div>
        </div>
      </div>

      {/* Chapters Preview */}
      <div className={styles.chapters}>
        <h2 className={styles.sectionTitle}>All Chapters</h2>
        <div className={styles.chapterGrid}>
          {[
            { num: 1, title: 'Introduction to Embodied Intelligence', icon: '🤖' },
            { num: 2, title: 'The Hardware Stack', icon: '🔩' },
            { num: 3, title: 'ROS 2 Fundamentals', icon: '⚙️' },
            { num: 4, title: 'Robot Description & Kinematics', icon: '🦾' },
            { num: 5, title: 'Physics Simulation with Gazebo', icon: '🌍' },
            { num: 6, title: 'High-Fidelity Simulation', icon: '🎮' },
            { num: 7, title: 'Perception Systems', icon: '👁️' },
            { num: 8, title: 'Navigation & Motion Planning', icon: '🚀' },
            { num: 9, title: 'Language Interface for Robots', icon: '💬' },
            { num: 10, title: 'Cognitive Architectures', icon: '🧠' },
            { num: 11, title: 'The Autonomous Humanoid Project', icon: '🏆' },
            { num: 12, title: 'Advanced Projects', icon: '🔬' },
            { num: 13, title: 'From Simulation to Reality', icon: '🔄' },
            { num: 14, title: 'The Future of Physical AI', icon: '✨' },
          ].map((chapter) => (
            <a
              key={chapter.num}
              href={useBaseUrl(`/docs/chapter-${chapter.num < 10 ? '0' : ''}${chapter.num}`)}
              className={styles.chapterCard}
            >
              <div className={styles.chapterIcon}>{chapter.icon}</div>
              <h3>Chapter {chapter.num}</h3>
              <p>{chapter.title}</p>
              <span className={styles.readMore}>Read More →</span>
            </a>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className={styles.cta}>
        <h2>Ready to Learn?</h2>
        <p>Start your journey into Physical AI and Humanoid Robotics today</p>
        <button
          onClick={() => setChatOpen(true)}
          className={`${styles.btn} ${styles.btnLarge}`}
        >
          Ask Farida Bot Now 🤖
        </button>
      </div>

      {/* Floating Chat Button */}
      <button
        className={styles.floatingChat}
        onClick={() => setChatOpen(!chatOpen)}
        title="Chat with Farida Bot"
      >
        <span className={styles.chatIcon}>💬</span>
      </button>

      {/* Chat Modal */}
      {chatOpen && (
        <div className={styles.chatModal}>
          <div className={styles.chatHeader}>
            <h3>Farida Bot 🤖</h3>
            <button
              onClick={() => setChatOpen(false)}
              className={styles.closeBtn}
            >
              ✕
            </button>
          </div>
          <div className={styles.chatBody} ref={chatBodyRef}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  marginBottom: '1rem',
                  textAlign: msg.sender === 'user' ? 'right' : 'left',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    maxWidth: '80%',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: msg.sender === 'user' ? '#667eea' : '#f0f0f0',
                    color: msg.sender === 'user' ? 'white' : '#333',
                    wordWrap: 'break-word',
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ textAlign: 'left', marginBottom: '1rem' }}>
                <div
                  style={{
                    display: 'inline-block',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.5rem',
                    backgroundColor: '#f0f0f0',
                    color: '#333',
                  }}
                >
                  ⏳ Thinking...
                </div>
              </div>
            )}
          </div>
          <div className={styles.chatFooter}>
            <input
              type="text"
              placeholder="Type your question..."
              className={styles.chatInput}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              className={styles.sendBtn}
              onClick={sendMessage}
              disabled={loading || !input.trim()}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}

export default Home;
