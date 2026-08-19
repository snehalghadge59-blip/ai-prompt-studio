import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { aiApi } from '../../services/aiApi';
import { Play, Copy, Check, Sliders, Sparkles, Terminal, FileCode2, Download } from 'lucide-react';

export function Playground() {
  const { activePrompt, addToast } = useApp();

  const [variableValues, setVariableValues] = useState({});
  const [modelConfig, setModelConfig] = useState({
    model: 'gemini-1.5-pro',
    temperature: 0.7
  });

  const [isExecuting, setIsExecuting] = useState(false);
  const [outputStream, setOutputStream] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (activePrompt) {
      const initialVars = {};
      (activePrompt.variables || []).forEach((v) => {
        initialVars[v] = '';
      });
      setVariableValues(initialVars);
      setModelConfig((prev) => ({
        ...prev,
        model: activePrompt.model || 'gemini-1.5-pro',
        temperature: activePrompt.temperature || 0.7
      }));
      setOutputStream('');
    }
  }, [activePrompt]);

  if (!activePrompt) {
    return (
      <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
        <Sparkles size={48} color="var(--accent-primary)" style={{ opacity: 0.5, marginBottom: '1rem' }} />
        <h3>Select a prompt template to execute</h3>
      </div>
    );
  }

  const interpolatedPrompt = aiApi.interpolateTemplate(activePrompt.templateText, variableValues);
  const estimatedInputTokens = aiApi.estimateTokens(interpolatedPrompt);

  const handleVariableChange = (varName, val) => {
    setVariableValues((prev) => ({ ...prev, [varName]: val }));
  };

  const handleExecute = async () => {
    setIsExecuting(true);
    setOutputStream('');

    try {
      await aiApi.executePromptStream(interpolatedPrompt, modelConfig, (chunk) => {
        setOutputStream(chunk);
      });
      addToast('Prompt executed successfully!', 'success');
    } catch (err) {
      addToast(`Execution failed: ${err.message}`, 'error');
    } finally {
      setIsExecuting(false);
    }
  };

  const handleCopy = () => {
    if (!outputStream) return;
    navigator.clipboard.writeText(outputStream);
    setCopied(true);
    addToast('Response copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      template: activePrompt,
      variableValues,
      config: modelConfig,
      output: outputStream
    }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activePrompt.title.toLowerCase().replace(/\s+/g, '_')}_config.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('Prompt configuration exported as JSON!', 'info');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={18} color="var(--accent-primary)" />
              <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--accent-primary)', fontWeight: 700 }}>
                Active Session
              </span>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>{activePrompt.title}</h3>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button onClick={handleExportJSON} className="btn btn-secondary btn-sm">
              <Download size={14} /> Export JSON
            </button>
            <button onClick={handleExecute} disabled={isExecuting} className="btn btn-primary" style={{ minWidth: '130px' }}>
              <Play size={16} /> {isExecuting ? 'Executing...' : 'Run Prompt'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Sliders size={16} color="var(--accent-secondary)" />
              <h4 style={{ fontSize: '0.95rem' }}>Model Configuration</h4>
            </div>

            <div className="form-group">
              <label className="form-label">Model Architecture</label>
              <select className="select" value={modelConfig.model} onChange={(e) => setModelConfig((prev) => ({ ...prev, model: e.target.value }))}>
                <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                <option value="gpt-4o-mini">GPT-4o Mini</option>
              </select>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                <span className="form-label">Temperature: {modelConfig.temperature}</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={modelConfig.temperature}
                onChange={(e) => setModelConfig((prev) => ({ ...prev, temperature: parseFloat(e.target.value) }))}
                style={{ accentColor: 'var(--accent-primary)', width: '100%', marginTop: '0.3rem' }}
              />
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <FileCode2 size={16} color="var(--accent-primary)" />
              <h4 style={{ fontSize: '0.95rem' }}>Template Variables</h4>
            </div>

            {(!activePrompt.variables || activePrompt.variables.length === 0) ? (
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No variables detected.</p>
            ) : (
              activePrompt.variables.map((varName) => (
                <div key={varName} className="form-group">
                  <label className="form-label">Variable: <code className="badge badge-cyan">{`{${varName}}`}</code></label>
                  <textarea
                    className="textarea"
                    style={{ minHeight: '70px', fontSize: '0.85rem' }}
                    placeholder={`Enter value for ${varName}...`}
                    value={variableValues[varName] || ''}
                    onChange={(e) => handleVariableChange(varName, e.target.value)}
                  />
                </div>
              ))
            )}

            <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>Input Tokens:</span>
              <span style={{ fontWeight: 600, color: 'var(--accent-primary)', fontFamily: 'var(--font-mono)' }}>
                ~{estimatedInputTokens} tokens
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Interpolated Prompt Payload</h4>
            <div style={{ background: 'var(--bg-input)', padding: '0.9rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', whiteSpace: 'pre-wrap', maxHeight: '140px', overflowY: 'auto' }}>
              {interpolatedPrompt}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.25rem', minHeight: '320px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Terminal size={16} color="var(--accent-success)" />
                <h4 style={{ fontSize: '0.95rem' }}>AI Response Output Stream</h4>
              </div>
              {outputStream && (
                <button onClick={handleCopy} className="btn btn-secondary btn-sm" style={{ padding: '0.2rem 0.6rem' }}>
                  {copied ? <Check size={14} color="var(--accent-success)" /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              )}
            </div>

            <div style={{ flex: 1, background: '#090d16', color: '#e2e8f0', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', whiteSpace: 'pre-wrap', overflowY: 'auto', minHeight: '200px' }}>
              {isExecuting && !outputStream && (
                <span className="animate-pulse" style={{ color: 'var(--accent-secondary)' }}>
                  ⚡ Streaming live response output...
                </span>
              )}
              {outputStream || (!isExecuting && (
                <span style={{ color: '#475569' }}>// Output will stream live here when you click "Run Prompt"...</span>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
