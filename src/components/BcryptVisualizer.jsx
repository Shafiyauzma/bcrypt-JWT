import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronRight, ChevronLeft, ShieldCheck, Fingerprint, Cpu, Database, Laptop, CheckCircle2, Circle, Loader2 } from 'lucide-react';

export default function BcryptFlowVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [userInput, setUserInput] = useState('admin123');
  const [isHovering, setIsHovering] = useState(null);

  const STEP_DURATION = 5000;

  const flowData = [
    {
      id: 'frontend',
      title: "Plaintext Ingress",
      icon: <Laptop size={18} />,
      explanation: "The user submits their raw password. The frontend transmits this directly to the authentication API over TLS.",
      codeLog: `POST /api/login\nPayload: { "pass": "${userInput}" }`
    },
    {
      id: 'api',
      title: "Cryptographic Salting",
      icon: <Fingerprint size={18} />,
      explanation: "A highly unique 128-bit cryptographic Salt is generated and fused. Identical passwords yield entirely different outputs.",
      codeLog: `const salt = generateSalt(128);\n// result: "jX$89Lp!2zQ.wRk"`
    },
    {
      id: 'crypto',
      title: "Blowfish Engine",
      icon: <Cpu size={18} />,
      explanation: "The engine forcefully processes the salted text through 1,024 iterative limits. This artificial slowdown neutralizes hardware brute-force attacks.",
      codeLog: `await bcrypt.hash("${userInput}", salt, 10)\n// Processing 1,024 rounds...`
    },
    {
      id: 'db',
      title: "Vault Persistence",
      icon: <Database size={18} />,
      explanation: "The 60-character Bcrypt master string is committed to the database. The original plaintext is completely wiped from server memory.",
      codeLog: `INSERT INTO users (hash)\nVALUES ("$2b$10$jX$89LpsuS...4X2QvY.9zB")\n// Plaintext destroyed.`
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= flowData.length - 1 ? 0 : prev + 1));
    }, STEP_DURATION);
    return () => clearInterval(timer);
  }, [isPlaying, step, userInput]);

  const handleManual = (n) => { setStep(n); setIsPlaying(false); };

  const Connector = ({ isDone, isAnimating }) => (
    <div style={{ width: '1px', height: '40px', background: '#333', position: 'relative' }}>
       {isDone && <div style={{ position: 'absolute', inset: 0, background: '#fff', boxShadow: `0 0 10px #fff` }} />}
       {isAnimating && (
          <motion.div initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 0.8, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, width: '100%', background: '#fff', boxShadow: `0 0 15px #fff` }} />
       )}
       {isAnimating && (
          <motion.div initial={{ y: 0 }} animate={{ y: 40 }} transition={{ duration: 0.8, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, left: '-3px', width: '7px', height: '7px', borderRadius: '50%', background: '#fff', boxShadow: `0 0 15px #fff` }} />
       )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%', maxWidth: '1400px', margin: '0 auto', fontFamily: '"Inter", sans-serif' }}>
      
      {/* Vercel Style Header / Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1rem', borderBottom: '1px solid #333' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#fff', color: '#000', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
               <ShieldCheck size={18} />
            </div>
            <div>
               <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#EDEDED' }}>Bcrypt Authentication</h3>
               <div style={{ color: '#888', fontSize: '0.75rem' }}>Interactive System Architecture</div>
            </div>
         </div>

         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#0A0A0A', padding: '0.3rem', borderRadius: '6px', border: '1px solid #333' }}>
             <button onClick={() => handleManual(Math.max(0, step - 1))} disabled={step === 0} style={{ border: 'none', padding: '0.4rem', background: 'transparent', cursor: step === 0 ? 'not-allowed' : 'pointer' }}><ChevronLeft size={16} color="#888" /></button>
             <button onClick={() => setIsPlaying(!isPlaying)} style={{ border: 'none', background: 'transparent', color: '#EDEDED', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', minWidth: '80px', justifyContent: 'center' }}>
                 {isPlaying ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}
             </button>
             <button onClick={() => handleManual(Math.min(flowData.length - 1, step + 1))} disabled={step === flowData.length - 1} style={{ border: 'none', padding: '0.4rem', background: 'transparent', cursor: step === flowData.length - 1 ? 'not-allowed' : 'pointer' }}><ChevronRight size={16} color="#888" /></button>
         </div>
      </div>

      {/* Pure Vercel Minimalist Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1.2fr) minmax(380px, 1.5fr)', gap: '1.5rem', minHeight: '600px' }}>
        
        {/* COLUMN 1: Interactive Browser */}
        <div style={{ background: '#000', borderRadius: '12px', border: '1px solid #333', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
           <div style={{ padding: '0.6rem 1rem', background: '#0A0A0A', borderBottom: '1px solid #333', display: 'flex', gap: '6px' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#333' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#333' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#333' }} />
           </div>
           
           <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                 <h2 style={{ color: '#EDEDED', fontSize: '1.1rem', margin: '0 0 0.2rem 0', fontWeight: 600 }}>Secure Login</h2>
                 <p style={{ color: '#888', fontSize: '0.85rem', margin: 0 }}>Try typing a custom password.</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                 <div>
                    <div style={{ color: '#888', fontSize: '0.75rem', marginBottom: '0.4rem', fontWeight: 500 }}>Email Address</div>
                    <div style={{ padding: '0.8rem', background: '#0A0A0A', border: '1px solid #333', borderRadius: '6px', color: '#888', fontSize: '0.9rem' }}>user@acme.com</div>
                 </div>
                 
                 {/* TRUE INTERACTION: Input updates backend logs live */}
                 <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                       <div style={{ color: '#888', fontSize: '0.75rem', fontWeight: 500 }}>Password</div>
                       {step > 0 && <div style={{ color: '#EF4444', fontSize: '0.65rem', textTransform: 'uppercase' }}>Locked during transmit</div>}
                    </div>
                    <input 
                       type="text" 
                       value={userInput}
                       onChange={(e) => {
                          setUserInput(e.target.value);
                          setIsPlaying(false);
                          setStep(0); // Reset to beginning to show the new transmission
                       }}
                       disabled={step > 0}
                       style={{ width: '100%', padding: '0.8rem', background: step > 0 ? '#0A0A0A' : '#111', border: step === 0 ? '1px solid #666' : '1px solid #333', borderRadius: '6px', color: '#EDEDED', fontFamily: 'monospace', fontSize: '0.9rem', outline: 'none', transition: 'all 0.2s', opacity: step > 0 ? 0.6 : 1 }}
                    />
                 </div>
              </div>

              <button 
                 onClick={() => { setIsPlaying(true); setStep(0); }}
                 style={{ width: '100%', padding: '0.8rem', background: step >= 3 ? '#10B981' : (step === 0 ? '#EDEDED' : '#0A0A0A'), color: step === 0 ? '#000' : (step >= 3 ? '#000' : '#888'), border: step > 0 && step < 3 ? '1px solid #333' : 'none', borderRadius: '6px', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease', marginTop: '1rem', cursor: step === 0 ? 'pointer' : 'default' }}>
                 {step === 0 ? "Sign In" : step >= 3 ? "Authenticated ✔" : <><Loader2 size={16} className="spin" /> Processing Backend...</>}
              </button>
           </div>
        </div>

        {/* COLUMN 2: Minimalist Interactive Topology */}
        <div style={{ background: '#000', borderRadius: '12px', border: '1px solid #333', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyItems: 'center', padding: '2rem 0' }}>
           <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)', backgroundSize: '30px 30px', opacity: 0.3 }} />

           <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', height: '100%' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;
                 const isHovered = isHovering === i;

                 return (
                    <React.Fragment key={node.id}>
                       <motion.div 
                          onHoverStart={() => setIsHovering(i)} onHoverEnd={() => setIsHovering(null)}
                          onClick={() => handleManual(i)}
                          animate={{ 
                             borderColor: isActive ? '#fff' : (isHovered ? '#666' : '#333'),
                             background: isActive ? '#0A0A0A' : '#000',
                             boxShadow: isActive ? `0 0 30px rgba(255,255,255,0.1), inset 0 0 10px rgba(255,255,255,0.05)` : 'none'
                          }}
                          transition={{ duration: 0.2 }}
                          style={{
                             padding: '0.8rem 1rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '1rem',
                             width: '260px', border: '1px solid #333', cursor: 'pointer', zIndex: 2
                          }}
                       >
                          <div style={{ color: isActive ? '#fff' : '#888', display: 'flex' }}>{node.icon}</div>
                          <div>
                             <div style={{ color: isActive ? '#EDEDED' : '#888', fontSize: '0.9rem', fontWeight: 600 }}>{node.title}</div>
                             <div style={{ color: '#555', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Node {i + 1}</div>
                          </div>
                       </motion.div>

                       {i < flowData.length - 1 && (
                          <Connector isDone={step > i + 1} isAnimating={step === i + 1} />
                       )}
                    </React.Fragment>
                 );
              })}
           </div>
        </div>

        {/* COLUMN 3: Clickable Code Trace Accordion */}
        <div style={{ background: '#000', borderRadius: '12px', border: '1px solid #333', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
           <div style={{ padding: '1rem', borderBottom: '1px solid #333', background: '#0A0A0A' }}>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#888', letterSpacing: '0.05em', fontWeight: 600 }}>Real-Time Diagnostics</div>
              <div style={{ color: '#EDEDED', fontSize: '1rem', fontWeight: 600 }}>Execution Trace Log</div>
           </div>
           
           <div style={{ overflowY: 'auto', flex: 1, padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;
                 const isDone = step > i;

                 return (
                    <div 
                       key={`accord-${i}`} 
                       onClick={() => handleManual(i)}
                       style={{ background: isActive ? '#0A0A0A' : 'transparent', border: isActive ? `1px solid #444` : '1px solid transparent', borderRadius: '8px', padding: '1rem', cursor: 'pointer', transition: 'all 0.2s', position: 'relative', overflow: 'hidden' }}
                    >
                       {/* Active Sidebar Indicator */}
                       {isActive && <motion.div layoutId="activeIndicator" style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '3px', background: '#fff' }} />}

                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          {isDone ? <CheckCircle2 size={16} color="#888" /> : isActive ? <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}><Circle size={14} color="#fff" fill="#fff" /></motion.div> : <Circle size={16} color="#333" />}
                          <span style={{ color: isActive ? '#fff' : '#888', fontWeight: 500, fontSize: '0.9rem' }}>{node.title}</span>
                       </div>

                       <AnimatePresence>
                          {isActive && (
                             <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden', paddingLeft: '1.8rem' }}>
                                <p style={{ color: '#aaa', fontSize: '0.85rem', lineHeight: 1.6, marginTop: '0.8rem', marginBottom: '1rem' }}>
                                   {node.explanation}
                                </p>
                                <div style={{ background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '1rem', fontFamily: 'monospace', fontSize: '0.75rem', color: '#EDEDED', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                                   {node.codeLog}
                                </div>
                             </motion.div>
                          )}
                       </AnimatePresence>
                    </div>
                 );
              })}
           </div>
        </div>

      </div>
      <style dangerouslySetInnerHTML={{__html: ` .spin { animation: spin 2s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } } `}} />
    </div>
  );
}
