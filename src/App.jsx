import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/common/Navbar';
import { ToastContainer } from './components/common/Toast';
import { PromptLibrary } from './components/prompt-studio/PromptLibrary';
import { Playground } from './components/prompt-studio/Playground';

function AppContent() {
  const { activeTab } = useApp();

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        {activeTab === 'library' && <PromptLibrary />}
        {activeTab === 'playground' && <Playground />}
      </main>

      <footer style={{ borderTop: '1px solid var(--border-color)', padding: '1.5rem 0', textAlign: 'center', fontSize: '0.825rem', color: 'var(--text-muted)', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1250px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>AI Prompt Studio | Prompt Engineering & Model Playground</div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <span className="badge badge-indigo">React 18</span>
            <span className="badge badge-cyan">Context API</span>
            <span className="badge badge-emerald">AI Engine</span>
          </div>
        </div>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
