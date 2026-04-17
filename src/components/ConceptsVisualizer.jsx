import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Key, ShieldCheck } from 'lucide-react';

export default function ConceptsVisualizer({ setActiveTab }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', width: '100%', paddingBottom: '4rem' }}>
      
      {/* Intro text */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', textShadow: '0 0 20px rgba(99, 102, 241, 0.3)' }}>Security, Simplified.</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Understanding complex cryptographic ecosystems doesn't have to be hard. Before we run the technical machine simulations, let's break down exactly what <strong>JWT</strong> and <strong>Bcrypt</strong> exist to do using real-world analogies.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '3rem', width: '100%' }}>
        
        {/* JWT CONCEPT CARD */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-panel" 
          style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}
        >
           <div style={{ position: 'relative', height: '280px', width: '100%', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(15, 20, 35, 1))', zIndex: 1 }} />
             <img src="/jwt.png" alt="JWT Keycard Concept" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'rgba(99, 102, 241, 0.3)', backdropFilter: 'blur(10px)', padding: '0.5rem 1rem', borderRadius: '100px', color: '#fff', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.5rem', zIndex: 2, border: '1px solid rgba(99,102,241, 0.5)' }}>
               <Key size={14} /> THE HOTEL KEYCARD
             </div>
           </div>
           
           <div style={{ padding: '2.5rem', zIndex: 2, marginTop: '-40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
             <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <span className="text-jwt-signature">JWT</span> Explained
             </h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Imagine a <strong>Digital Hotel Keycard</strong>. When you check in (login), the front desk (server) programs your room number and allowed permissions onto the card, and officially signs it with their managerial stamp (Private Key).
             </p>
             <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                You carry this card around. Every time you try to open a door (ask the server for data), the door instantly checks if the receptionist's stamp is mathematically valid. The hotel doesn't have to call down to the front desk to see who you are—<strong>your card proves your identity all on its own.</strong>
             </p>
             <button onClick={() => setActiveTab('jwt')} className="btn btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
               Run JWT Technical Simulation <ArrowRight size={18} />
             </button>
           </div>
        </motion.div>


         {/* BCRYPT CONCEPT CARD */}
         <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-panel" 
          style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}
        >
           <div style={{ position: 'relative', height: '280px', width: '100%', overflow: 'hidden' }}>
             <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(15, 20, 35, 1))', zIndex: 1 }} />
             <img src="/bcrypt.png" alt="Bcrypt Vault Concept" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', background: 'rgba(16, 185, 129, 0.3)', backdropFilter: 'blur(10px)', padding: '0.5rem 1rem', borderRadius: '100px', color: '#fff', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '0.5rem', zIndex: 2, border: '1px solid rgba(16,185,129, 0.5)' }}>
               <ShieldCheck size={14} /> THE VAULT'S PAPER SHREDDER
             </div>
           </div>
           
           <div style={{ padding: '2.5rem', zIndex: 2, marginTop: '-40px', flex: 1, display: 'flex', flexDirection: 'column' }}>
             <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <span className="text-success" style={{ color: 'var(--success)' }}>Bcrypt</span> Explained
             </h3>
             <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                Imagine a <strong>One-Way Paper Shredder</strong> attached to a permanent vault. When a user creates a password, they drop it into this magic shredder. The shredder mathematically rips the password into totally unrecognizable confetti strips. 
             </p>
             <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                The database stores the <em>confetti</em>, never the original password! It is physically impossible to tape the confetti back together to read the original password. When logging in later, the server takes you new password attempt, shreds it exactly the same way, and just checks if the "new confetti" matches the "stored confetti" in the vault!
             </p>
             <button onClick={() => setActiveTab('bcrypt')} className="btn btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
               Run Bcrypt Technical Simulation <ArrowRight size={18} />
             </button>
           </div>
        </motion.div>

      </div>
    </div>
  );
}
