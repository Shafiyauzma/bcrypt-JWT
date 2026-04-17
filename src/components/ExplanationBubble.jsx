import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const ExplanationBubble = ({ text, isVisible }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'var(--bg-surface)',
            backdropFilter: 'blur(16px)',
            padding: '1.2rem 2rem',
            borderRadius: '12px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(139, 92, 246, 0.3)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            maxWidth: '600px',
            textAlign: 'center',
          }}
        >
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '0.5rem', borderRadius: '8px', display: 'flex', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
            <Sparkles size={20} color="var(--primary)" />
          </div>
          <p style={{ fontWeight: 500, fontSize: '1rem', color: 'var(--text-primary)', margin: 0, letterSpacing: '0.02em' }}>
            {text}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExplanationBubble;
