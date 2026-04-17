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
      explanation: "The user triggers an action. The browser attaches the unencrypted Base64 JWT directly from LocalStorage into the HTTP Authorization header."
    },
    {
      id: 'interceptor',
      title: "Malicious Interception",
      icon: <AlertOctagon size={20} />,
      color: "#EF4444", // Red
      explanation: "A hacker intercepts the token. Because the payload is just Base64 (not encrypted), they decode it, change 'role: user' to 'admin', and re-encode it."
    },
    {
      id: 'gateway',
      title: "Security Gateway",
      icon: <ShieldCheck size={20} />,
      color: "#60A5FA", // Blue
      explanation: "The Backend receives the altered token. It immediately runs the HMAC-SHA256 math against the *new* payload using its highly-classified Private Key."
    },
    {
      id: 'db',
      title: "Authorization Core",
      icon: <Database size={20} />,
      color: "#34D399", // Green
      explanation: "The math reveals a mismatch! Since the payload was altered, the resulting signature mismatches the original token. The API throws a 403 Forbidden."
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

  const Connector = ({ isDone, isAnimating, startColor, endColor }) => (
    <div style={{ width: '2px', height: '40px', background: 'rgba(255,255,255,0.03)', position: 'relative' }}>
       {isDone && <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, ${startColor}, ${endColor})`, boxShadow: `0 0 10px ${endColor}50` }} />}
       
       {isAnimating && (
          <motion.div 
            initial={{ height: 0 }} animate={{ height: '100%' }} transition={{ duration: 1.0, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, width: '100%', background: `linear-gradient(to bottom, ${startColor}, ${endColor})`, boxShadow: `0 0 15px ${endColor}` }}
          />
       )}

       {isAnimating && (
          <motion.div 
            initial={{ y: 0 }} animate={{ y: 40 }} transition={{ duration: 1.0, ease: 'linear' }}
            style={{ position: 'absolute', top: 0, left: '-4px', width: '10px', height: '10px', borderRadius: '50%', background: '#fff', boxShadow: `0 0 20px ${endColor}, 0 0 10px #fff` }}
          />
       )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', width: '100%', maxWidth: '1400px', margin: '0 auto', height: 'calc(100vh - 80px)', minHeight: '650px' }}>
      
      {/* Top Controls */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
         <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(20,20,20,0.8)', padding: '0.4rem', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
             <button className="btn" onClick={() => handleManual(Math.max(0, step - 1))} disabled={step === 0} style={{ border: 'none', padding: '0.5rem', background: 'transparent' }}><ChevronLeft size={18} color="#aaa" /></button>
             <button className="btn" onClick={() => setIsPlaying(!isPlaying)} style={{ padding: '0.5rem 1.5rem', borderRadius: '100px', width: '120px', display: 'flex', justifyContent: 'center', background: 'linear-gradient(135deg, #fff, #ddd)', color: '#000', fontWeight: 700, boxShadow: '0 4px 15px rgba(255,255,255,0.2)' }}>
                 {isPlaying ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Play</>}
             </button>
             <button className="btn" onClick={() => handleManual(Math.min(flowData.length - 1, step + 1))} disabled={step === flowData.length - 1} style={{ border: 'none', padding: '0.5rem', background: 'transparent' }}><ChevronRight size={18} color="#aaa" /></button>
         </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(320px, 1.2fr) minmax(350px, 1.2fr)', gap: '1.5rem', flex: 1 }}>
        
        {/* COLUMN 1: Frontend Simulation */}
        <div style={{ background: 'linear-gradient(180deg, #111 0%, #050505 100%)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
           <div style={{ padding: '0.8rem 1rem', background: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '6px' }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
           </div>
           
           <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
                 <div style={{ width: '60px', height: '60px', margin: '0 auto 1rem auto', borderRadius: '16px', background: 'linear-gradient(135deg, #F472B620, #EF444420)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <img src="/j1.png" style={{ width: '100%', height: '100%', borderRadius: '16px', objectFit: 'cover' }} alt="icon" />
                 </div>
                 <h2 style={{ color: '#fff', fontSize: '1.2rem', margin: 0, fontWeight: 700 }}>Storage Session</h2>
                 <p style={{ color: '#888', fontSize: '0.8rem', marginTop: '0.5rem' }}>Live Token Management</p>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                 <div style={{ padding: '1rem', background: step >= 1 ? 'linear-gradient(135deg, #EF444420, transparent)' : 'rgba(0,0,0,0.5)', border: step >= 1 ? '1px dashed #EF4444' : '1px solid rgba(255,255,255,0.05)', borderRadius: '12px', color: step >= 1 ? '#EF4444' : '#fff', fontSize: '0.85rem', fontFamily: 'monospace', wordBreak: 'break-all', transition: 'all 0.5s ease', boxShadow: step >= 1 ? 'inset 0 0 20px rgba(239, 68, 68, 0.2)' : 'none' }}>
                    <div style={{ color: step >= 1 ? '#EF4444' : '#888', fontSize: '0.65rem', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 800 }}>Assigned Bearer Payload</div>
                    {step >= 1 ? `{"id": 4, "role": "admin"}` : `{"id": 4, "role": "user"}`}
                 </div>
              </div>

              <button style={{ width: '100%', padding: '0.8rem', background: step >= 3 ? 'linear-gradient(135deg, #EF4444, #B91C1C)' : (step === 0 ? 'linear-gradient(135deg, #3B82F6, #2563EB)' : 'linear-gradient(135deg, #F59E0B, #D97706)'), color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontWeight: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', transition: 'all 0.4s ease', marginTop: '0.5rem', boxShadow: step === 0 ? '0 10px 20px rgba(59, 130, 246, 0.4)' : (step >= 3 ? '0 10px 20px rgba(239, 68, 68, 0.4)' : 'none') }}>
                 {step >= 3 ? "HTTP 403 Forbidden" : step === 0 ? "Send Original HTTP Request" : <><Loader2 size={16} className="spin" /> Sending Altered Token...</>}
              </button>
           </div>
        </div>

        {/* COLUMN 2: Gradient Flowchart Topology */}
        <div style={{ background: 'linear-gradient(180deg, #0A0A0A 0%, #000 100%)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }}>
           
           <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translate(-50%, 0)', width: '200px', height: '200px', background: flowData[step].color, opacity: 0.15, filter: 'blur(80px)', transition: 'all 1s ease' }} />
           <div style={{ position: 'absolute', bottom: '10%', left: '50%', transform: 'translate(-50%, 0)', width: '250px', height: '250px', background: step > 0 ? flowData[step-1].color : 'transparent', opacity: 0.1, filter: 'blur(60px)', transition: 'all 1s ease' }} />

           <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

           <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;

                 return (
                    <React.Fragment key={node.id}>
                       
                       <motion.div 
                          animate={{ 
                             borderColor: isActive ? node.color : 'rgba(255,255,255,0.05)',
                             boxShadow: isActive ? `0 20px 40px ${node.color}20, inset 0 0 15px ${node.color}15` : '0 10px 20px rgba(0,0,0,0.5)',
                             scale: isActive ? 1.05 : 1,
                             y: isActive ? -5 : 0
                          }}
                          transition={{ delay: isActive && i > 0 ? 1.0 : 0, duration: 0.4, type: 'spring' }}
                          style={{
                             background: isActive ? `linear-gradient(135deg, ${node.color}15 0%, rgba(10,10,10,0.95) 100%)` : `linear-gradient(135deg, rgba(20,20,20,0.8) 0%, rgba(5,5,5,0.9) 100%)`,
                             padding: '1.2rem', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '1rem',
                             width: '260px', border: '1px solid', backdropFilter: 'blur(10px)',
                             transformStyle: 'preserve-3d'
                          }}
                       >
                          <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: isActive ? `linear-gradient(135deg, ${node.color}80, ${node.color}20)` : 'rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'center', alignItems: 'center', color: isActive ? '#fff' : '#666', border: isActive ? `1px solid ${node.color}` : '1px solid transparent', boxShadow: isActive ? `0 0 15px ${node.color}50` : 'none', transition: 'all 0.4s ease' }}>
                             {node.icon}
                          </div>
                          <div>
                             <div style={{ color: isActive ? node.color : '#666', fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 800 }}>Phase {i + 1}</div>
                             <div style={{ color: isActive ? '#fff' : '#aaa', fontSize: '0.9rem', fontWeight: 700 }}>{node.title}</div>
                          </div>
                       </motion.div>

                       {i < flowData.length - 1 && (
                          <Connector 
                             isDone={step > i + 1} 
                             isAnimating={step === i + 1} 
                             startColor={flowData[i].color}
                             endColor={flowData[i+1].color} 
                          />
                       )}
                    </React.Fragment>
                 );
              })}
           </div>
        </div>

        {/* COLUMN 3: Gradient Accordion Sidebar */}
        <div style={{ background: 'linear-gradient(180deg, #111 0%, #050505 100%)', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
           <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <h3 style={{ color: '#fff', fontSize: '1.1rem', margin: 0, fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                 <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: step >= 3 ? '#EF4444' : '#10B981', boxShadow: step >= 3 ? '0 0 10px #EF4444' : '0 0 10px #10B981' }} />
                 Execution Trace
              </h3>
              <p style={{ color: '#888', fontSize: '0.8rem', margin: '0.4rem 0 0 0' }}>Real-time cryptographic breakdown</p>
           </div>
           
           <div style={{ padding: '1rem', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {flowData.map((node, i) => {
                 const isActive = step === i;
                 const isDone = step > i;

                 return (
                    <motion.div layout key={`accord-${i}`} style={{ background: isActive ? `linear-gradient(135deg, ${node.color}15 0%, rgba(20,20,20,0.9) 100%)` : 'rgba(255,255,255,0.02)', border: isActive ? `1px solid ${node.color}40` : '1px solid rgba(255,255,255,0.05)', borderRadius: '16px', overflow: 'hidden', padding: '1.2rem', transition: 'all 0.3s ease', boxShadow: isActive ? `0 10px 30px rgba(0,0,0,0.5)` : 'none' }}>
                       
                       <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          {isDone ? <CheckCircle2 size={20} color={i === 1 || i === 3 ? "#EF4444" : "#10B981"} /> : isActive ? <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 2 }}><Circle size={20} color={node.color} fill={node.color} fillOpacity="0.3" /></motion.div> : <Circle size={20} color="#444" />}
                          <span style={{ color: isActive ? '#fff' : (isDone ? '#bbb' : '#777'), fontWeight: isActive ? 700 : 500, fontSize: '0.95rem' }}>{node.title}</span>
                       </div>

                       <AnimatePresence>
                          {isActive && (
                             <motion.div 
                                initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                animate={{ height: 'auto', opacity: 1, marginTop: '1.2rem' }}
                                transition={{ delay: i > 0 ? 1.0 : 0, duration: 0.4 }}
                                exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                style={{ overflow: 'hidden' }}
                             >
                                <div style={{ borderLeft: `2px solid ${node.color}`, paddingLeft: '1rem', marginBottom: '1rem' }}>
                                   <p style={{ color: '#ccc', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>
                                      {node.explanation}
                                   </p>
                                </div>
                                <div style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '0.8rem', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' }}>
                                   <div style={{ fontSize: '0.65rem', color: '#666', textTransform: 'uppercase', marginBottom: '0.4rem', fontWeight: 800, letterSpacing: '0.05em' }}>Network Event Log</div>
                                   <div style={{ color: node.color, fontSize: '0.8rem', fontFamily: 'monospace', fontWeight: 600 }}>{i === 1 ? "! Tampering Detected" : i === 3 ? "✖ Connection Terminated!" : "✔ Validated mathematically"}</div>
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
      <style dangerouslySetInnerHTML={{__html: ` .spin { animation: spin 1s linear infinite; } @keyframes spin { 100% { transform: rotate(360deg); } } `}} />
    </div>
  );
}
