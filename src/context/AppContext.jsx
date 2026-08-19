import React, { createContext, useContext, useReducer, useEffect } from 'react';

const defaultPrompts = [
  {
    id: 'p1',
    title: 'React Custom Hook Generator',
    description: 'Generates a production-ready custom React hook with full state & error handling.',
    category: 'React & Frontend',
    systemInstruction: 'You are a Senior React Developer. Write clean, documented React custom hooks.',
    templateText: 'Create a custom React hook named {hookName} that handles {functionality}. Include loading state, error catching, and refetch capability.',
    variables: ['hookName', 'functionality'],
    model: 'gemini-1.5-pro',
    temperature: 0.7,
    isFavorite: true,
    createdAt: '2026-08-15'
  },
  {
    id: 'p2',
    title: 'REST API Service Refactoring',
    description: 'Refactor standard fetch calls into async/await service modules.',
    category: 'Architecture',
    systemInstruction: 'You are an API Architect expert in JavaScript ES6+ and clean code standard.',
    templateText: 'Refactor this API call for {endpoint} to use async/await, custom headers for authorization, and strict response validation: \n\n{code}',
    variables: ['endpoint', 'code'],
    model: 'gemini-1.5-flash',
    temperature: 0.4,
    isFavorite: false,
    createdAt: '2026-08-18'
  },
  {
    id: 'p3',
    title: 'CSS Grid & Flexbox Layout Fixer',
    description: 'Diagnoses layout overflows and generates clean responsive CSS grid rules.',
    category: 'UI/UX & CSS',
    systemInstruction: 'You are a CSS Master. Solve layout bugs cleanly using modern CSS Variables and Flexbox/Grid.',
    templateText: 'Diagnose why my layout is breaking on mobile viewports for {componentName}. Here is the current CSS:\n\n{cssCode}',
    variables: ['componentName', 'cssCode'],
    model: 'gemini-1.5-pro',
    temperature: 0.5,
    isFavorite: true,
    createdAt: '2026-08-19'
  }
];

const AppContext = createContext();

const initialState = {
  theme: localStorage.getItem('prompt_studio_theme') || 'dark',
  activeTab: 'library', // 'library' | 'playground' | 'defense'
  prompts: JSON.parse(localStorage.getItem('prompt_studio_templates')) || defaultPrompts,
  activePrompt: defaultPrompts[0],
  toasts: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload };

    case 'SET_ACTIVE_TAB':
      return { ...state, activeTab: action.payload };

    case 'SET_ACTIVE_PROMPT':
      return { ...state, activePrompt: action.payload };

    case 'ADD_PROMPT': {
      const updated = [action.payload, ...state.prompts];
      localStorage.setItem('prompt_studio_templates', JSON.stringify(updated));
      return { ...state, prompts: updated, activePrompt: action.payload };
    }

    case 'UPDATE_PROMPT': {
      const updated = state.prompts.map((p) => (p.id === action.payload.id ? action.payload : p));
      localStorage.setItem('prompt_studio_templates', JSON.stringify(updated));
      return {
        ...state,
        prompts: updated,
        activePrompt: state.activePrompt?.id === action.payload.id ? action.payload : state.activePrompt
      };
    }

    case 'DELETE_PROMPT': {
      const filtered = state.prompts.filter((p) => p.id !== action.payload);
      localStorage.setItem('prompt_studio_templates', JSON.stringify(filtered));
      return {
        ...state,
        prompts: filtered,
        activePrompt: state.activePrompt?.id === action.payload ? filtered[0] || null : state.activePrompt
      };
    }

    case 'TOGGLE_FAVORITE_PROMPT': {
      const toggled = state.prompts.map((p) =>
        p.id === action.payload ? { ...p, isFavorite: !p.isFavorite } : p
      );
      localStorage.setItem('prompt_studio_templates', JSON.stringify(toggled));
      return { ...state, prompts: toggled };
    }

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] };

    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.payload) };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('prompt_studio_theme', state.theme);
  }, [state.theme]);

  const toggleTheme = () => {
    dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' });
  };

  const addToast = (message, type = 'info') => {
    const id = Date.now().toString();
    dispatch({ type: 'ADD_TOAST', payload: { id, message, type } });
    setTimeout(() => {
      dispatch({ type: 'REMOVE_TOAST', payload: id });
    }, 4000);
  };

  const removeToast = (id) => {
    dispatch({ type: 'REMOVE_TOAST', payload: id });
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        dispatch,
        toggleTheme,
        addToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
