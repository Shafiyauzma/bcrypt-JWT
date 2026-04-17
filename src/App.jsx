import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Fingerprint, Code2, ArrowDown } from 'lucide-react';
import BcryptVisualizer from './components/BcryptVisualizer';
import JwtVisualizer from './components/JwtVisualizer';
import './index.css';

export default function App() {
  
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Universal Header */}
      <header style={{ position: 'fixed', top: 0, width: '100%', background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)', zIndex: 100 }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
            <Shield size={24} color="var(--primary)" /> AuthLens
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => scrollTo('bcrypt-section')}>Bcrypt Hashing</span>
            <span style={{ cursor: 'pointer' }} onClick={() => scrollTo('jwt-section')}>JWT Tokens</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 2rem', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ maxWidth: '800px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            <Lock size={14} /> THE BEGINNER'S GUIDE TO WEB SECURITY
          </div>
          <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem' }}>
             Cryptography, <br/><span style={{ color: 'var(--text-secondary)' }}>made simple.</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Discover how modern web applications protect your passwords and prove your identity without ever actually memorizing who you are.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
             <button className="btn btn-primary" onClick={() => scrollTo('bcrypt-section')}>Start Learning <ArrowDown size={18} /></button>
          </div>
        </motion.div>
      </section>

      {/* Bcrypt Section */}
      <section id="bcrypt-section" className="section-container">
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '5rem' }}>
          <div className="concept-badge" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <Fingerprint size={14} /> Part 1: Storing Passwords
          </div>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem' }}>The Unbreakable Paper Shredder.</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '700px', lineHeight: 1.7 }}>
            If a company saves your password as raw text, a single database hack exposes millions of accounts. To fix this, we use an algorithm called <strong>Bcrypt</strong>. 
          </p>
        </div>

        {/* Visual Analogy */}
        <div className="glass-panel" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '0', marginBottom: '4rem' }}>
           <div style={{ position: 'relative', minHeight: '300px' }}>
              <img src="/bcrypt.png" alt="Vault Concept" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(20,20,20,0) 50%, rgba(20,20,20,1))' }} />
           </div>
           <div style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>How it works in real life:</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Imagine a magical, one-way paper shredder attached to a vault. When you create a password, the system drops it into the shredder.</p>
              <p style={{ color: 'var(--text-secondary)' }}>The shredder mathematically rips it into confetti. We store the confetti. When you log in later, we ask for your password, shred it again in the exact same way, and simply check if the "new confetti" matches the "stored confetti" in our vault!</p>
           </div>
        </div>

        {/* Technical Auto Simulation */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
           <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>Let's see the math in action.</h3>
           <BcryptVisualizer />
        </div>

      </section>


      {/* JWT Section */}
      <section id="jwt-section" className="section-container" style={{ borderBottom: 'none' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: '5rem' }}>
          <div className="concept-badge" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent)', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
            <Code2 size={14} /> Part 2: Session Verification
          </div>
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem' }}>The Digital Hotel Keycard.</h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', maxWidth: '700px', lineHeight: 1.7 }}>
            Once you log in, how does the website remember you without asking for your password on every page? Instead of saving your active session in a database, modern apps give you a <strong>JSON Web Token (JWT)</strong>.
          </p>
        </div>

        {/* Visual Analogy */}
        <div className="glass-panel" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '0', marginBottom: '4rem' }}>
           <div style={{ position: 'relative', minHeight: '300px' }}>
              <img src="/jwt.png" alt="JWT Concept" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, rgba(20,20,20,0) 50%, rgba(20,20,20,1))' }} />
           </div>
           <div style={{ padding: '4rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>How it works in real life:</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>Think of a Hotel Keycard. After you prove who you are at the front desk, they program a plastic card with your room number and permissions. Crucially, they electronically <em>sign</em> it.</p>
              <p style={{ color: 'var(--text-secondary)' }}>You carry this card around. When you tap a door, the door doesn't call the front desk to ask who you are. The door just checks if the signature on the card is valid. Your "token" proves your identity all by itself.</p>
           </div>
        </div>

        {/* Technical Auto Simulation */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
           <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>Let's forge our own token.</h3>
           <JwtVisualizer />
        </div>

      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '3rem 0', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
         <Shield size={24} style={{ opacity: 0.3, marginBottom: '1rem' }} />
         <p>AuthLens • Visualizing complex security since 2026</p>
      </footer>

    </>
  );
}
