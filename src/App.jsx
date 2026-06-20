import React from 'react';
import { Sparkles, ArrowRight, Shield, Zap, Layers, Github, Twitter, TerminalSquare } from 'lucide-react';
import './App.css';

function App() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-content">
          <div className="logo">
            <Sparkles className="logo-icon" size={28} />
            <span>Aurora</span>
          </div>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#docs">Documentation</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="nav-actions">
            <button className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
              Login
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="bg-glow-1"></div>
        <div className="bg-glow-2"></div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>Introducing Aurora Web v2.0</span>
            </div>
            <h1 className="hero-title">
              Build the future of the <br />
              <span className="text-gradient">Open Web</span>
            </h1>
            <p className="hero-subtitle">
              The next-generation framework for building stunning, high-performance web applications. Engineered for speed, designed for scale.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary">
                Get Started <ArrowRight size={20} />
              </button>
              <button className="btn btn-secondary">
                <TerminalSquare size={20} /> npm install aurora
              </button>
            </div>

            {/* Mockup Dashboard */}
            <div className="dashboard-preview">
              <div className="dashboard-header">
                <div className="mac-dot red"></div>
                <div className="mac-dot yellow"></div>
                <div className="mac-dot green"></div>
              </div>
              <div className="dashboard-body">
                 <div className="dashboard-image-placeholder">
                    <Layers size={64} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
                    <h2>Your Workspace Analytics</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Data Visualization Canvas</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why choose <span className="text-gradient">Aurora?</span></h2>
            <p className="section-subtitle">
              Everything you need to build production-ready applications, right out of the box. No configuration required.
            </p>
          </div>

          <div className="features-grid">
            <div className="glass-panel feature-card">
              <div className="feature-icon-wrapper">
                <Zap size={28} />
              </div>
              <h3 className="feature-title">Lightning Fast</h3>
              <p className="feature-desc">
                Built on top of a highly optimized Rust core, Aurora delivers sub-millisecond response times and blazing fast HMR.
              </p>
            </div>

            <div className="glass-panel feature-card">
              <div className="feature-icon-wrapper">
                <Shield size={28} />
              </div>
              <h3 className="feature-title">Secure by Default</h3>
              <p className="feature-desc">
                Enterprise-grade security built-in. Automatic XSS protection, CSRF tokens, and robust content security policies.
              </p>
            </div>

            <div className="glass-panel feature-card">
              <div className="feature-icon-wrapper">
                <Layers size={28} />
              </div>
              <h3 className="feature-title">Modular Architecture</h3>
              <p className="feature-desc">
                Easily scale your application with our plugin ecosystem. Import only what you need, keep your bundle size microscopic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-content">
          <div className="logo">
            <Sparkles className="logo-icon" size={24} />
            <span style={{ fontSize: '1.2rem' }}>Aurora</span>
          </div>
          <p className="footer-text">© 2026 Aurora Framework. Open Source.</p>
          <div className="nav-links" style={{ gap: '1rem' }}>
            <a href="#"><Github size={20} /></a>
            <a href="#"><Twitter size={20} /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
