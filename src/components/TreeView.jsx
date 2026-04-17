import React from 'react';
import { motion } from 'framer-motion';
import { Box, Type, AlignLeft, List, Minus, Code } from 'lucide-react';

const getIconForTag = (tag) => {
  switch (tag) {
    case 'DIV': return <Box size={14} color="var(--primary)" />;
    case 'H1': return <Type size={14} color="var(--accent)" />;
    case 'P': return <AlignLeft size={14} color="var(--text-secondary)" />;
    case 'UL': return <List size={14} color="#ec4899" />;
    case 'LI': return <Minus size={14} color="#10b981" />;
    default: return <Code size={14} />;
  }
};

const VDomNode = ({ node, type, isChanged, highlight }) => {
  return (
    <motion.div
      layout
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className={`node ${type} ${isChanged ? 'changed' : ''} ${highlight ? 'highlight' : ''}`}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
        {getIconForTag(node.tag)}
        <span className="mono" style={{ fontSize: '0.95rem', color: 'var(--text-primary)', fontWeight: 600 }}>{node.tag}</span>
      </div>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textAlign: 'center', padding: '0 8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%', fontStyle: 'italic', background: 'rgba(255,255,255,0.03)', borderRadius: '4px' }}>
        {node.content ? `"${node.content}"` : "..."}
      </span>
      {node.children && node.children.length > 0 && <div className="connector" />}
    </motion.div>
  );
};

const TreeView = ({ data, type, changedNodes = [], highlightNode = null, isActive = false }) => {
  const renderNode = (node) => {
    const isChanged = changedNodes.includes(node.id);
    const isHighlighted = highlightNode === node.id;
    return (
      <div key={node.id} className="node-container">
        <VDomNode node={node} type={type} isChanged={isChanged} highlight={isHighlighted} />
        {node.children && node.children.length > 0 && (
          <div className="tree-level">
            {node.children.map(child => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  const isVDOM = type === 'vdom';
  const glowColor = isVDOM ? 'rgba(56, 189, 248, 0.4)' : 'rgba(16, 185, 129, 0.4)';

  return (
    <div className="glass" style={{ 
      borderRadius: '16px', 
      padding: '2rem', 
      flex: 1, 
      minHeight: '450px', 
      display: 'flex', 
      flexDirection: 'column',
      boxShadow: isActive ? `0 0 30px ${glowColor}, inset 0 0 20px rgba(255,255,255,0.02)` : '0 4px 30px rgba(0, 0, 0, 0.3), inset 0 0 20px rgba(255,255,255,0.02)',
      border: isActive ? `1px solid ${isVDOM ? 'var(--vdom-color)' : 'var(--realdom-color)'}` : '1px solid rgba(255, 255, 255, 0.08)',
      transition: 'all 0.4s ease'
    }}>
      <div style={{
        display: 'inline-flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '0.5rem 1.5rem',
        borderRadius: '8px',
        backgroundColor: type === 'vdom' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(16, 185, 129, 0.1)',
        color: type === 'vdom' ? 'var(--vdom-color)' : 'var(--realdom-color)',
        border: `1px solid ${type === 'vdom' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(16, 185, 129, 0.2)'}`,
        margin: '0 auto 2rem auto',
        fontWeight: '600',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        fontSize: '0.85rem'
      }}>
        {type === 'vdom' ? '✨ Virtual DOM Snapshot' : '🌱 Browser Real DOM'}
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', flex: 1, alignItems: 'center' }}>
        {renderNode(data)}
      </div>
    </div>
  );
};

export default TreeView;
export { VDomNode };
