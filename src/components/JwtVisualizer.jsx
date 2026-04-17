import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronRight, ChevronLeft, ShieldCheck, PenTool, Database, Laptop, CheckCircle2, Circle, Loader2, AlertOctagon } from 'lucide-react';

export default function JwtFlowVisualizer() {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const STEP_DURATION = 5500;

  const flowData = [
    {
      id: 'frontend',
      title: "Client Workspace",
      icon: <Laptop size={20} />,
      color: "#F472B6", // Pink
      explanation: "The user triggers an action. The browser attaches the Base64 JWT (containing user data/roles) directly from LocalStorage into the HTTP Authorization header."
    },
    {
      id: 'interceptor',
      title: "Malicious Interception",
      icon: <AlertOctagon size={20} />,
      color: "#EF4444", // Red
      explanation: "A hacker intercepts the token. Because the payload is just Base64 (not encrypted), they easily decode it, change 'role: user' to 'role: admin', and re-encode it."
    },
    {
      id: 'gateway',
      title: "Security Gateway",
      icon: <ShieldCheck size={20} />,
      color: "#60A5FA", // Blue
      explanation: "The Backend receives the altered token. It immediately runs the HMAC-SHA256 mathematical algorithm against the *new* payload using its highly-classified Private Key."
    },
    {
      id: 'db',
      title: "Authorization Core",
      icon: <Database size={20} />,
      color: "#34D399", // Green
      explanation: "The math reveals a mismatch! Since the payload was altered, the resulting signature doesn't match the original token's stamp. The API throws a hard 403 Forbidden rejection."
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStep((prev) => (prev >= flowData.length - 1 ? 0 : prev + 1));
    }, STEP_DURATION);
    return () => clearInterval(timer);
  }, [isPlaying, step]);

  const handleManual = (n) => { setStep(n); setIsPlaying(false); };

  // Helper component for the vertical Connector line
  const Connector = ({ isDone, isAnimating, color }) => (
    <div style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.05)', position: 'relative' }}>
       {/* Solid line if past */}
       {isDone && <div style={{ position: 'absolute', inset: 0, background: color, boxShadow: `0 0 10px ${color}` }} />}
       
       {/* Animated drawing line if currently transitioning */}
       {isAnimating && (
          <motion.div 
            initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 1.0, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, width: '100%', background: color, boxShadow: `0 0 15px ${color}` }}
          />
       )}

       {/* Traveling Particle */}
       {isAnimating && (
          <motion.div 
            initial={{ y: 0 }} animate={{ y: 40 }} transition={{ duration: 1.0, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, left: '-4px', width: '10px', height: '10px', borderRadius: '50%', background: '#fff', boxShadow: `0 0 15px ${color}, 0 0 10px #fff` }}
          />
       )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '1400px', margin: '0 auto', height: 'calc(100vh - 80px)', minHeight: '650px' }}>
      
      {/* Top Controls */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#0A0A0A', padding: '0.4rem', borderRadius: '100px', border: '1px solid #333' }}>
             <button className="btn" onClick={() => handleManual(Math.max(0, step - 1))} disabled={step === 0} style={{ border: 'none', padding: '0.5rem', background: 'transparent' }}><ChevronLeft size={18} color="#888" /></button>
             <button className="btn" onClick={() => setIsPlaying(!isPlaying)} style={{ padding: '0.5rem 1.5rem', borderRadius: '100px', width: '120px', display: 'flex', justifyContent: 'center', background: '#fff', color: '#000', fontWeight: 600 }}>
                 {isPlaying ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Play</>}
             </button>
             <button className="btn" onClick={() => handleManual(Math.min(flowData.length - 1, step + 1))} disabled={step === flowData.length - 1} style={{ border: 'none', padding: '0.5rem', background: 'transparent' }}><ChevronRight size={18} color="#888" /></button>
         </div>
      </div>

      {/* Extreme Premium 3-Column Vercel Architecture (Restored) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1.2fr) minmax(350px, 1.2fr)', gap: '1.5rem', flex: 1 }}>
        
        {/* COLUMN 1: Realistic Frontend Simulation */}
        <div style={{ background: '#0A0A0A', borderRadius: '24px', border: '1px solid #222', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
           <div style={{ padding: '0.8rem 1rem', background: '#111', borderBottom: '1px solid #222', display: 'flex', gap: '6px' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
           </div>
           
           <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                 <img src="/j1.png" style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover', margin: '0 auto 1rem auto' }} alt="icon" />
                 <h2 style={{ color: '#fff', fontSize: '1.2rem', margin: 0 }}>Storage Session</h2>
                 <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '0.5rem' }}>Application token management</p>
              </div>

              {/* Reactive Form UI */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                 <div>
                    <div style={{ color: '#666', fontSize: '0.75rem', marginBottom: '0.4rem', fontWeight: 600 }}>Bearer Token Payload</div>
                    <div style={{ padding: '0.8rem', background: step >= 1 ? '#ef444410' : '#111', border: step >= 1 ? '1px dashed #ef444450' : '1px solid #333', borderRadius: '8px', color: step >= 1 ? '#EF4444' : '#fff', fontSize: '0.8rem', fontFamily: 'monospace', wordBreak: 'break-all', transition: 'all 0.3s ease' }}>
                       {step >= 1 ? `{"id": 4, "role": "admin"}` : `{"id": 4, "role": "user"}`}
                    </div>
                 </div>
              </div>

              {/* Reactive Button */}
              <button style={{ width: '100%', padding: '0.8rem', background: step >= 3 ? '#EF4444' : (step === 0 ? '#333' : '#F59E0B'), color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.3s ease', marginTop: '1rem' }}>
                 {step >= 3 ? "HTTP 403 Forbidden" : step === 0 ? "Token Secure" : <><Loader2 size={16} className="spin" /> Sending Altered Token...</>}
              </button>
           </div>
        </div>

        {/* COLUMN 2: Elegant Vertical Flow Topology */}
        <div style={{ background: '#0A0A0A', borderRadius: '24px', border: '1px solid #222', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
           
           <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '24px 24px', opacity: 0.5 }} />

           {/* Vertical Step Nodes cleanly connected by flex-lines */}
           <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;
                 const isDone = step > i;

                 return (
                    <React.Fragment key={node.id}>
                       
                       {/* The Step Name Card */}
                       <motion.div 
                          animate={{ 
                             borderColor: isActive ? node.color : '#222',
                             boxShadow: isActive ? `0 0 40px ${node.color}30, inset 0 0 20px ${node.color}10` : 'none',
                             scale: isActive ? 1.05 : 1
                          }}
                          // Pop after 1s delay matches arrival of the animated dot if it's arriving from prev
                          transition={{ delay: isActive && i > 0 ? 1.0 : 0, duration: 0.3 }}
                          style={{
                             background: '#111', padding: '1rem', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '1rem',
                             width: '240px', border: '1px solid #222'
                          }}
                       >
                          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: isActive ? `${node.color}20` : '#222', display: 'flex', justifyContent: 'center', alignItems: 'center', color: isActive ? node.color : '#888', transition: 'all 0.3s ease' }}>
                             {node.icon}
                          </div>
                          <div>
                             <div style={{ color: '#888', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>Phase {i + 1}</div>
                             <div style={{ color: isActive ? '#fff' : '#aaa', fontSize: '0.85rem', fontWeight: 600 }}>{node.title}</div>
                          </div>
                       </motion.div>

                       {/* The explicit line connecting directly to the next card */}
                       {i < flowData.length - 1 && (
                          <Connector 
                             isDone={step > i + 1} 
                             isAnimating={step === i + 1} 
                             color={flowData[i+1].color} 
                          />
                       )}
                    </React.Fragment>
                 );
              })}
           </div>
        </div>

        {/* COLUMN 3: The Expanding Accordion Sidebar */}
        <div style={{ background: '#0A0A0A', borderRadius: '24px', border: '1px solid #222', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
           <div style={{ padding: '1.5rem', borderBottom: '1px solid #222' }}>
              <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: 0, fontWeight: 700 }}>Execution Trace</h3>
              <p style={{ color: '#888', fontSize: '0.8rem', margin: '0.5rem 0 0 0' }}>Real-time backend breakdown</p>
           </div>
           
           <div style={{ padding: '1rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;
                 const isDone = step > i;

                 return (
                    <motion.div layout key={`accord-${i}`} style={{ background: isActive ? '#111' : 'transparent', border: isActive ? `1px solid ${node.color}50` : '1px solid transparent', borderRadius: '16px', overflow: 'hidden', padding: '1rem', transition: 'all 0.3s ease' }}>
                       
                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          {isDone ? <CheckCircle2 size={18} color={i === 3 ? "#EF4444" : "#10B981"} /> : isActive ? <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Circle size={18} color={node.color} fill={node.color} fillOpacity="0.2" /></motion.div> : <Circle size={18} color="#444" />}
                          <span style={{ color: isActive ? '#fff' : (isDone ? '#bbb' : '#555'), fontWeight: isActive ? 600 : 500, fontSize: '0.9rem' }}>{node.title}</span>
                       </div>

                       <AnimatePresence>
                          {isActive && (
                             <motion.div 
                                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                animate={{ height: 'auto', opacity: 1, marginTop: '1rem' }}
                                transition={{ delay: i > 0 ? 1.0 : 0, duration: 0.4 }}
                                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                style={{ overflow: 'hidden' }}
                             >
                                <div style={{ borderLeft: `2px solid ${node.color}`, paddingLeft: '1rem', marginBottom: '1rem' }}>
                                   <p style={{ color: '#aaa', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>
                                      {node.explanation}
                                   </p>
                                </div>
                                <div style={{ background: '#000', border: '1px solid #222', borderRadius: '8px', padding: '0.8rem' }}>
                                   <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 700 }}>Network Event Log</div>
                                   <div style={{ color: node.color, fontSize: '0.8rem', fontFamily: 'monospace' }}>{i === 1 ? "! Tampering Detected" : i === 3 ? "✖ Connection Terminated!" : "✔ Validated mathematically"}</div>
                                </div>
                             </motion.div>
                          )}
                       </AnimatePresence>

                    </motion.div>
                 );
              })}
           </div>
        </div>

      </div>
      <style dangerouslySetInnerHTML={{__html: ` .spin { animation: spin 2s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } } `}} />
    </div>
  );
}
