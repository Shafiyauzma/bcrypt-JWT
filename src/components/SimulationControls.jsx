import React from 'react';
import { Play, Plus, Trash2, Edit3, RotateCcw, Video } from 'lucide-react';
import { motion } from 'framer-motion';

const SimulationControls = ({ onUpdate, onReset, isProcessing, onAutoPlay, isAutoPlaying }) => {
  return (
    <div className="glass" style={{ padding: '1rem 1.5rem', borderRadius: '12px', display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', margin: '0 auto', maxWidth: 'max-content', border: '1px solid rgba(255,255,255,0.1)' }}>
      
      {!isAutoPlaying ? (
        <>
          <button className="glow-button" onClick={() => onAutoPlay()} style={{ '--surface-color': 'rgba(16, 185, 129, 0.2)', '--shadow-color': 'rgba(16, 185, 129, 0.4)', borderColor: 'var(--realdom-color)', color: 'var(--realdom-color)' }} disabled={isProcessing}>
            <Video size={18} /> Automated Demo
          </button>
          
          <div style={{ width: '1px', background: 'rgba(255,255,255,0.1)', margin: '0 0.5rem' }} />

          <button className="glow-button" onClick={() => onUpdate('text')} disabled={isProcessing}>
            <Edit3 size={16} /> Edit Text
          </button>
          <button className="glow-button" onClick={() => onUpdate('structure')} style={{ '--surface-color': 'rgba(245, 158, 11, 0.2)', '--shadow-color': 'rgba(251, 191, 36, 0.4)', borderColor: 'var(--accent)', color: 'var(--accent)' }} disabled={isProcessing}>
            <Plus size={16} /> Add Node
          </button>
          <button className="glow-button" onClick={() => onUpdate('remove')} style={{ '--surface-color': 'rgba(239, 68, 68, 0.2)', '--shadow-color': 'rgba(251, 113, 133, 0.4)', borderColor: 'var(--diff-color)', color: 'var(--diff-color)' }} disabled={isProcessing}>
            <Trash2 size={16} /> Remove Node
          </button>
          <button className="glow-button" onClick={onReset} style={{ '--surface-color': 'rgba(148, 163, 184, 0.2)', '--shadow-color': 'rgba(148, 163, 184, 0.4)', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)' }} disabled={isProcessing}>
            <RotateCcw size={16} /> Reset
          </button>
        </>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.2rem 1rem' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
            <Video size={20} color="var(--realdom-color)" />
          </motion.div>
          <span style={{ fontWeight: 500, color: 'var(--realdom-color)', letterSpacing: '0.02em' }}>Executing Automated Walkthrough...</span>
          <button className="glow-button" onClick={onReset} style={{ '--surface-color': 'rgba(148, 163, 184, 0.2)', '--shadow-color': 'rgba(148, 163, 184, 0.4)', borderColor: 'var(--text-secondary)', color: 'var(--text-secondary)', marginLeft: '1rem' }}>
            Halt
          </button>
        </div>
      )}
    </div>
  );
};

export default SimulationControls;
