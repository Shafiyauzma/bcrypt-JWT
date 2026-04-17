import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, MonitorSmartphone, Database, AlertTriangle, CheckCircle, FileText, Globe, ExternalLink, Activity } from 'lucide-react';

const getCategoryColor = (category) => {
  switch(category) {
    case '100': return 'var(--code-100)';
    case '200': return 'var(--code-200)';
    case '300': return 'var(--code-300)';
    case '400': return 'var(--code-400)';
    case '500': return 'var(--code-500)';
    default: return '#fff';
  }
};

const getAnimationSequence = () => {
  return { reqDuration: 1.5, processDuration: 2.0, resDuration: 1.5 };
};

const StatusCodeVisualizer = ({ data, isActive }) => {
  const [phase, setPhase] = useState('idle'); // idle -> requesting -> processing -> responding -> done
  const color = getCategoryColor(data.category);

  useEffect(() => {
    if (isActive) {
      setPhase('requesting');
      const timings = getAnimationSequence(data.code);
      
      const t1 = setTimeout(() => setPhase('processing'), timings.reqDuration * 1000);
      const t2 = setTimeout(() => setPhase('responding'), (timings.reqDuration + timings.processDuration) * 1000);
      const t3 = setTimeout(() => setPhase('done'), (timings.reqDuration + timings.processDuration + timings.resDuration) * 1000);
      
      return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
    } else {
      setPhase('idle');
    }
  }, [isActive, data]);

  if (!isActive) return null;

  return (
    <div style={{ width: '100%', height: '100%', display: 'grid', gridTemplateColumns: 'minmax(600px, 1fr) 1fr', position: 'relative' }}>
      
      {/* Left Text / UI Side */}
      <div style={{ padding: '8rem 4rem 4rem 6rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 10 }}>
        
        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', fontWeight: 700, padding: '0.5rem 1rem', borderRadius: '100px', background: `rgba(${color}, 0.1)`, border: `1px solid ${color}`, color: color, marginBottom: '1.5rem', letterSpacing: '0.1em' }}>
            <Activity size={16} /> HTTP {data.category.replace('00', 'XX')} SYNC PROTOCOL
          </div>
        </motion.div>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h1 style={{ fontSize: '7rem', fontWeight: 900, margin: 0, lineHeight: 1, color: '#fff', textShadow: `0 0 50px ${color}` }}>
            {data.code}
          </h1>
          <h2 style={{ fontSize: '2.5rem', color: color, margin: '1rem 0 2rem 0', fontWeight: 800 }}>{data.title}</h2>
        </motion.div>

        {/* Description & Real-World */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} style={{ background: 'var(--bg-surface)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', marginBottom: '3rem', maxWidth: '600px' }}>
          <p style={{ color: 'var(--text-primary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '1.5rem', fontWeight: 500 }}>
            {data.desc}
          </p>
          <div style={{ borderLeft: `3px solid ${color}`, paddingLeft: '1rem' }}>
            <div style={{ fontWeight: 700, color: color, marginBottom: '0.4rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Real World Example</div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6, fontStyle: 'italic' }}>"{data.realWorld}"</p>
          </div>
        </motion.div>

        {/* Cinematic Network Mini-Visualization */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '600px', position: 'relative' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MonitorSmartphone size={32} color={phase === 'done' ? color : "var(--text-primary)"} />
              </div>
            </div>

            <div style={{ flex: 1, position: 'relative', height: '2px', background: 'rgba(255,255,255,0.1)', margin: '0 2rem' }}>
              <AnimatePresence>
                {phase === 'requesting' && (
                  <motion.div initial={{ left: '0%', opacity: 1 }} animate={{ left: '100%', opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.5, ease: 'linear' }} style={{ position: 'absolute', top: -4, width: '10px', height: '10px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 10px #fff' }} />
                )}
                {(phase === 'responding' || phase === 'done') && (
                  <motion.div initial={{ left: '100%', opacity: 1 }} animate={{ left: phase === 'done' ? '0%' : '50%', opacity: phase === 'done' ? 0 : 1 }} transition={{ duration: 1.5, ease: 'linear' }} style={{ position: 'absolute', top: -6, width: '14px', height: '14px', borderRadius: '4px', background: color, boxShadow: `0 0 15px ${color}` }} />
                )}
              </AnimatePresence>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
              <motion.div 
                animate={{ borderColor: phase === 'processing' || phase === 'responding' ? color : 'rgba(255,255,255,0.1)', boxShadow: phase === 'processing' || phase === 'responding' ? `0 0 30px ${color}, inset 0 0 15px rgba(0,0,0,0.5)` : 'inset 0 0 15px rgba(0,0,0,0.5)' }}
                style={{ width: '80px', height: '80px', borderRadius: '20px', background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                {data.category === '200' && <CheckCircle size={32} color={phase === 'processing' || phase === 'responding' || phase === 'done' ? color : "var(--text-secondary)"} />}
                {data.category === '400' && <AlertTriangle size={32} color={phase === 'processing' || phase === 'responding' || phase === 'done' ? color : "var(--text-secondary)"} />}
                {data.category === '500' && <Server size={32} color={phase === 'processing' || phase === 'responding' || phase === 'done' ? color : "var(--text-secondary)"} />}
                {data.category === '300' && <ExternalLink size={32} color={phase === 'processing' || phase === 'responding' || phase === 'done' ? color : "var(--text-secondary)"} />}
                {data.category === '100' && <Globe size={32} color={phase === 'processing' || phase === 'responding' || phase === 'done' ? color : "var(--text-secondary)"} />}
              </motion.div>
            </div>
            
          </div>
        </motion.div>

      </div>

      {/* Right Massive Image */}
      <div style={{ position: 'relative', width: '100%', height: '100%' }}>
        <motion.div
           initial={{ opacity: 0, scale: 1.1 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 10, ease: 'easeOut' }} // Slow zoom cinematic effect
           style={{ width: '100%', height: '100%', overflow: 'hidden' }}
        >
          <img src={data.imgPath} alt={data.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: 0.9 }} />
        </motion.div>
        
        {/* Gradient Mask to blend image into background */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to right, var(--bg-main) 0%, transparent 100%)', zIndex: 1 }} />
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, var(--bg-main) 0%, transparent 30%)', zIndex: 1 }} />
      </div>

    </div>
  );
};

export default StatusCodeVisualizer;
