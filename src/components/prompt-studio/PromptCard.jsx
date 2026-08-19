import React from 'react';
import { useApp } from '../../context/AppContext';
import { Star, Edit3, Trash2, Tag, ArrowRight } from 'lucide-react';

export function PromptCard({ prompt, onEdit }) {
  const { activePrompt, dispatch, addToast } = useApp();
  const isActive = activePrompt?.id === prompt.id;

  const handleFavorite = (e) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_FAVORITE_PROMPT', payload: prompt.id });
    addToast(prompt.isFavorite ? 'Removed from favorites' : 'Added to favorites', 'info');
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete template "${prompt.title}"?`)) {
      dispatch({ type: 'DELETE_PROMPT', payload: prompt.id });
      addToast('Prompt template deleted', 'success');
    }
  };

  return (
    <div
      className="glass-card"
      onClick={() => dispatch({ type: 'SET_ACTIVE_PROMPT', payload: prompt })}
      style={{
        padding: '1.25rem',
        cursor: 'pointer',
        borderLeft: isActive ? '4px solid var(--accent-primary)' : '1px solid var(--border-color)',
        background: isActive ? 'var(--bg-card-hover)' : 'var(--bg-card)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <div>
          <span className="badge badge-indigo" style={{ marginBottom: '0.4rem', fontSize: '0.65rem' }}>
            {prompt.category}
          </span>
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: isActive ? 'var(--accent-primary)' : 'var(--text-primary)' }}>
            {prompt.title}
          </h4>
        </div>
        <button onClick={handleFavorite} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.2rem' }}>
          <Star size={18} fill={prompt.isFavorite ? '#f59e0b' : 'none'} color={prompt.isFavorite ? '#f59e0b' : 'var(--text-muted)'} />
        </button>
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.8rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {prompt.description}
      </p>

      {prompt.variables && prompt.variables.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          <Tag size={12} color="var(--text-muted)" />
          {prompt.variables.map((v) => (
            <span key={v} className="badge badge-cyan" style={{ fontSize: '0.65rem', textTransform: 'none' }}>
              {`{${v}}`}
            </span>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem', marginTop: '0.5rem' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          {prompt.model}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <button onClick={(e) => { e.stopPropagation(); onEdit(prompt); }} className="btn btn-secondary btn-sm" style={{ padding: '0.25rem 0.5rem' }}>
            <Edit3 size={14} />
          </button>
          <button onClick={handleDelete} className="btn btn-secondary btn-sm" style={{ padding: '0.25rem 0.5rem', color: 'var(--accent-danger)' }}>
            <Trash2 size={14} />
          </button>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            Open <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}
