import React, { useState } from 'react';
import { ShieldCheck, Code, Layers, Globe, Layout, HelpCircle } from 'lucide-react';

export function DefensePanel() {
  const [activeSkillId, setActiveSkillId] = useState('react-es6');

  const skillsMap = [
    {
      id: 'react-es6',
      skillName: '1. React.js & JavaScript (ES6+)',
      icon: Code,
      badge: 'Core React',
      summary: 'Demonstrated via functional components, custom hooks, string interpolation, and regex pattern matching.',
      codeExamples: [
        {
          file: 'src/services/aiApi.js',
          concept: 'Regex Variable Interpolation',
          snippet: `interpolateTemplate(templateString, variables = {}) {\n  let result = templateString;\n  Object.keys(variables).forEach((key) => {\n    const regex = new RegExp(\`\\\\{\${key}\\\\}\`, 'g');\n    result = result.replace(regex, variables[key] || \`{\${key}}\`);\n  });\n  return result;\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How did you handle dynamic template variables in React?'\nAnswer: 'In AI Prompt Studio, I built an interpolation engine in JS ES6 using regex replacing {variable} tags dynamically as users type without causing extraneous re-renders.'"
    },
    {
      id: 'state-management',
      skillName: '2. State Management (Context API & Reducer)',
      icon: Layers,
      badge: 'State Spec',
      summary: 'Demonstrated using React Context API + useReducer for saved prompts, active playground state, and theme persistence.',
      codeExamples: [
        {
          file: 'src/context/AppContext.jsx',
          concept: 'Context API + Reducer for Prompts',
          snippet: `function appReducer(state, action) {\n  switch (action.type) {\n    case 'ADD_PROMPT': return { ...state, prompts: [action.payload, ...state.prompts] };\n    case 'TOGGLE_FAVORITE': return { ...state, prompts: toggledPrompts };\n  }\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How is state managed in AI Prompt Studio?'\nAnswer: 'I used React Context API combined with useReducer to provide a clean single source of truth for prompt templates, active session parameters, and toast notifications.'"
    },
    {
      id: 'rest-api',
      skillName: '3. Simulated Streaming & REST API Integration',
      icon: Globe,
      badge: 'API & Streaming',
      summary: 'Demonstrated via async/await promise loops simulating live response streaming and token estimation.',
      codeExamples: [
        {
          file: 'src/services/aiApi.js',
          concept: 'Async Streaming Callback Loop',
          snippet: `for (let i = 0; i < words.length; i++) {\n  accumulatedText += words[i] + ' ';\n  onChunk(accumulatedText);\n  await new Promise(resolve => setTimeout(resolve, 30));\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How do you simulate or integrate live streaming text from AI APIs?'\nAnswer: 'I used async promise delays with callback triggers to deliver word-by-word streaming text directly into local React state, mimicking real SSE/WebSocket streaming.'"
    },
    {
      id: 'responsive-design',
      skillName: '4. Responsive Design & CSS Variables',
      icon: Layout,
      badge: 'CSS3 & UI/UX',
      summary: 'Built with dark/light glassmorphism styling, CSS Grid, and fluid card layouts.',
      codeExamples: [
        {
          file: 'src/index.css',
          concept: 'CSS Variables & Glassmorphism',
          snippet: `:root {\n  --bg-primary: #0b0f19;\n  --accent-primary: #6366f1;\n}\n.glass-card {\n  backdrop-filter: blur(16px);\n  border: 1px solid var(--border-color);\n}`
        }
      ],
      interviewAnswer:
        "Q: 'How did you style the application?'\nAnswer: 'I authored custom CSS using CSS Variables for theme switching, combined with glassmorphism elevations and CSS Grid to ensure clean responsive behavior across desktop and mobile screens.'"
    }
  ];

  const activeSkill = skillsMap.find((s) => s.id === activeSkillId) || skillsMap[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="glass-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--accent-success)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
          <ShieldCheck size={24} color="var(--accent-success)" />
          <h3 style={{ fontSize: '1.25rem' }}>AI Prompt Studio - Interview Defense Guide</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Talking points explaining how this application maps directly to the React Developer job description.
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {skillsMap.map((skill) => {
            const Icon = skill.icon;
            const isSelected = skill.id === activeSkillId;
            return (
              <div key={skill.id} className="glass-card" onClick={() => setActiveSkillId(skill.id)} style={{ padding: '1rem 1.25rem', cursor: 'pointer', borderLeft: isSelected ? '4px solid var(--accent-primary)' : '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <Icon size={18} color={isSelected ? 'var(--accent-primary)' : 'var(--text-muted)'} />
                    <span style={{ fontSize: '0.925rem', fontWeight: 700, color: isSelected ? 'var(--accent-primary)' : 'var(--text-primary)' }}>{skill.skillName}</span>
                  </div>
                  <span className={`badge ${isSelected ? 'badge-cyan' : 'badge-indigo'}`} style={{ fontSize: '0.65rem' }}>{skill.badge}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <span className="badge badge-emerald" style={{ marginBottom: '0.5rem' }}>Skill Breakdown</span>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{activeSkill.skillName}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{activeSkill.summary}</p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>Code Implementation Proof:</h4>
            {activeSkill.codeExamples.map((ex) => (
              <div key={ex.file} style={{ marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--accent-secondary)', fontWeight: 600, marginBottom: '0.3rem' }}>{ex.concept} ({ex.file})</div>
                <pre style={{ background: '#090d16', color: '#38bdf8', padding: '0.8rem', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', overflowX: 'auto' }}>{ex.snippet}</pre>
              </div>
            ))}
          </div>

          <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-warning)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.4rem' }}>
              <HelpCircle size={16} /> Recommended Defense Script:
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'pre-line' }}>{activeSkill.interviewAnswer}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
