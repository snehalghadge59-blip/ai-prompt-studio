import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Save } from 'lucide-react';

export function PromptEditor({ initialPrompt, onClose }) {
  const { dispatch, addToast } = useApp();

  const [formData, setFormData] = useState({
    title: '',
    category: 'React & Frontend',
    description: '',
    systemInstruction: 'You are an expert AI software engineer.',
    templateText: '',
    variablesString: 'code, task',
    model: 'gemini-1.5-pro',
    temperature: 0.7
  });

  useEffect(() => {
    if (initialPrompt) {
      setFormData({
        ...initialPrompt,
        variablesString: (initialPrompt.variables || []).join(', ')
      });
    }
  }, [initialPrompt]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.templateText.trim()) {
      addToast('Please provide a title and template text.', 'error');
      return;
    }

    const variables = formData.variablesString
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);

    const payload = {
      ...formData,
      id: initialPrompt ? initialPrompt.id : `p_${Date.now()}`,
      variables,
      isFavorite: initialPrompt ? initialPrompt.isFavorite : false,
      createdAt: initialPrompt ? initialPrompt.createdAt : new Date().toISOString().split('T')[0]
    };

    if (initialPrompt) {
      dispatch({ type: 'UPDATE_PROMPT', payload });
      addToast('Prompt template updated!', 'success');
    } else {
      dispatch({ type: 'ADD_PROMPT', payload });
      addToast('New prompt template created!', 'success');
    }

    onClose();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label className="form-label">Template Title *</label>
        <input type="text" name="title" className="input" placeholder="e.g. React Custom Hook" value={formData.title} onChange={handleChange} required />
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label className="form-label">Category</label>
          <select name="category" className="select" value={formData.category} onChange={handleChange}>
            <option value="React & Frontend">React & Frontend</option>
            <option value="Architecture">Architecture</option>
            <option value="UI/UX & CSS">UI/UX & CSS</option>
            <option value="API Integration">API Integration</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">AI Model</label>
          <select name="model" className="select" value={formData.model} onChange={handleChange}>
            <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
            <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
            <option value="gpt-4o-mini">GPT-4o Mini</option>
          </select>
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Short Description</label>
        <input type="text" name="description" className="input" placeholder="Brief summary of this prompt template..." value={formData.description} onChange={handleChange} />
      </div>

      <div className="form-group">
        <label className="form-label">Prompt Template Text * (Use {"{variable}"} tags)</label>
        <textarea name="templateText" className="textarea" style={{ minHeight: '110px', fontFamily: 'var(--font-mono)' }} value={formData.templateText} onChange={handleChange} required />
      </div>

      <div className="form-group">
        <label className="form-label">Variables (comma separated)</label>
        <input type="text" name="variablesString" className="input" placeholder="e.g. componentName, task" value={formData.variablesString} onChange={handleChange} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
        <button type="submit" className="btn btn-primary"><Save size={16} /> Save Template</button>
      </div>
    </form>
  );
}
