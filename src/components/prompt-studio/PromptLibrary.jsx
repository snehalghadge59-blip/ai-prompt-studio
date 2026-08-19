import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { PromptCard } from './PromptCard';
import { PromptEditor } from './PromptEditor';
import { Modal } from '../common/Modal';
import { Plus, Search, Sparkles, Star } from 'lucide-react';

export function PromptLibrary() {
  const { prompts } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState(null);

  const categories = ['All', 'React & Frontend', 'Architecture', 'UI/UX & CSS', 'API Integration'];

  const filteredPrompts = prompts.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.variables || []).some((v) => v.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesFavorite = !showOnlyFavorites || p.isFavorite;

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const handleOpenCreateModal = () => {
    setEditingPrompt(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prompt) => {
    setEditingPrompt(prompt);
    setIsModalOpen(true);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} color="var(--accent-primary)" /> Prompt Engineering Templates
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Manage reusable prompt engineering templates for React & AI development.
            </p>
          </div>
          <button onClick={handleOpenCreateModal} className="btn btn-primary">
            <Plus size={18} /> New Prompt Template
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1', minWidth: '220px' }}>
            <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="input"
              style={{ paddingLeft: '2.4rem' }}
              placeholder="Search prompts or variables..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ minWidth: '180px' }}>
            <select className="select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
              {categories.map((cat) => (
                <option key={cat} value={cat}>Category: {cat}</option>
              ))}
            </select>
          </div>

          <button onClick={() => setShowOnlyFavorites((prev) => !prev)} className={`btn ${showOnlyFavorites ? 'btn-primary' : 'btn-secondary'}`}>
            <Star size={16} fill={showOnlyFavorites ? '#fff' : 'none'} /> Favorites
          </button>
        </div>
      </div>

      {filteredPrompts.length === 0 ? (
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
          No prompt templates found matching your search filters.
        </div>
      ) : (
        <div className="grid-3">
          {filteredPrompts.map((prompt) => (
            <PromptCard key={prompt.id} prompt={prompt} onEdit={handleOpenEditModal} />
          ))}
        </div>
      )}

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingPrompt ? 'Edit Prompt Template' : 'Create New Prompt Template'}>
        <PromptEditor initialPrompt={editingPrompt} onClose={() => setIsModalOpen(false)} />
      </Modal>

    </div>
  );
}
