import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Terminal, Sun, Moon } from 'lucide-react';

export function Navbar() {
  const { activeTab, theme, toggleTheme, dispatch } = useApp();

  const navItems = [
    { id: 'library', label: 'Prompt Library', icon: Sparkles },
    { id: 'playground', label: 'Execution Playground', icon: Terminal }
  ];

  return (
    <header className="glass-card" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0, position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ maxWidth: '1250px', margin: '0 auto', padding: '0.8rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ background: 'var(--gradient-primary)', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: '#fff', display: 'flex' }}>
            <Sparkles size={22} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }}>
              AI Prompt <span className="gradient-text">Studio</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
              Prompt Engineering & Model Playground
            </div>
          </div>
        </div>

        <nav style={{ display: 'flex', gap: '0.5rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: item.id })}
                className={`btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '0.85rem', padding: '0.5rem 0.9rem' }}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button
          onClick={toggleTheme}
          className="btn btn-secondary"
          style={{ padding: '0.55rem', borderRadius: 'var(--radius-full)' }}
        >
          {theme === 'dark' ? <Sun size={18} color="#f59e0b" /> : <Moon size={18} color="#6366f1" />}
        </button>

      </div>
    </header>
  );
}
