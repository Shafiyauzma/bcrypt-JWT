import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

const ProcessLog = ({ logs }) => {
  const logEndRef = useRef(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="glass" style={{ 
      padding: '1.5rem', 
      borderRadius: '16px', 
      height: '350px', 
      display: 'flex',
      flexDirection: 'column',
      background: 'rgba(15, 23, 42, 0.8)',
      border: '1px solid rgba(255, 255, 255, 0.05)',
      boxShadow: 'inset 0 0 15px rgba(0,0,0,0.5)'
    }}>
      <h4 style={{ color: 'var(--text-secondary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        <Terminal size={16} /> stdout stream
      </h4>
      <div className="mono" style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '0.5rem',
        overflowY: 'auto',
        flex: 1,
        paddingRight: '0.5rem',
        fontSize: '0.85rem'
      }}>
        <AnimatePresence>
          {logs.map((log, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              style={{ 
                borderLeft: `2px solid ${log.type === 'patch' ? 'var(--realdom-color)' : log.type === 'diff' ? 'var(--diff-color)' : log.type === 'vdom' ? 'var(--vdom-color)' : 'var(--primary)'}`, 
                paddingLeft: '0.8rem',
                display: 'flex',
                flexDirection: 'column',
                marginBottom: '0.2rem'
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.65rem' }}>[{new Date().toLocaleTimeString()}]</span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 400, marginTop: '2px' }}>
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={logEndRef} />
      </div>
    </div>
  );
};

export default ProcessLog;
