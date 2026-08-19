# AI Prompt Studio - Technical Interview Preparation Guide

This document provides a comprehensive technical guide and interview defense playbook for the **AI Prompt Studio** project. Use this guide to confidently explain your technical decisions, architecture, and code during your **React Frontend Developer** interview.

---

## 🎯 1. Executive Project Summary & Interview Pitch

> **Your 30-Second Elevator Pitch:**
> *"AI Prompt Studio is a modern React 18 application designed for prompt engineering and model execution. It allows developers to create reusable prompt templates with dynamic variable tags (`{code}`, `{task}`), tune model parameters like temperature and max tokens, and execute live simulated streaming text outputs. I built it using custom React hooks, Context API with a reducer for predictable state management, and a custom vanilla CSS glassmorphism design system."*

---

## 📋 2. Direct Mapping to Job Requirements

| Job Specification Requirement | Project Implementation | Key Files to Reference |
| :--- | :--- | :--- |
| **React.js & JavaScript (ES6+)** | Functional components, custom hooks (`useLocalStorage`), ES6 template interpolation with Regex, modular structure. | [`src/services/aiApi.js`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/services/aiApi.js), [`src/hooks/useLocalStorage.js`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/hooks/useLocalStorage.js) |
| **State Management (Context / Redux)** | React Context API combined with `useReducer` for single-direction global state flow and `localStorage` persistence. | [`src/context/AppContext.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/context/AppContext.jsx) |
| **REST API & Async Data Integration** | Simulated asynchronous streaming response loop with token calculation, async promise delays, and JSON export. | [`src/components/prompt-studio/Playground.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/components/prompt-studio/Playground.jsx) |
| **HTML5, CSS3 & Responsive UI/UX** | Custom Vanilla CSS Design System with CSS variables (`:root`), glassmorphism card elevation, and CSS Grid/Flexbox responsiveness. | [`src/index.css`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/index.css) |
| **Git, GitHub & Debugging** | Vite build setup, clean component separation, token profiling, and error toast feedback. | [`package.json`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/package.json), [`src/components/common/Toast.jsx`](file:///C:/Users/snehal/.gemini/antigravity-ide/scratch/ai-prompt-studio/src/components/common/Toast.jsx) |

---

## 💬 3. Expected Technical Questions & Winning Script Answers

### Question 1: *"How do you handle dynamic variable interpolation in prompt templates without breaking React re-renders?"*
**Answer Script:**
> *"I built a lightweight template interpolation engine in `src/services/aiApi.js`. It takes a template string containing `{variable}` placeholders and a key-value mapping object. Using JavaScript regular expressions (`new RegExp('\\{' + key + '\\}', 'g')`), it cleanly substitutes variables in real time. Because this operation is computed dynamically during render or inside execution callbacks, it avoids unneeded state mutations while maintaining crisp, immediate UI updates."*

```javascript
// Code Snippet to highlight:
interpolateTemplate(templateString, variables = {}) {
  if (!templateString) return '';
  let result = templateString;
  Object.keys(variables).forEach((key) => {
    const regex = new RegExp(`\\{${key}\\}`, 'g');
    result = result.replace(regex, variables[key] || `{${key}}`);
  });
  return result;
}
```

---

### Question 2: *"Why did you choose Context API with `useReducer` instead of Redux for state management?"*
**Answer Script:**
> *"For an application of this scale, React Context API paired with `useReducer` provides Redux-style single-direction data flow and strict action types (`ADD_PROMPT`, `UPDATE_PROMPT`, `TOGGLE_FAVORITE_PROMPT`) without introducing external dependencies or boilerplate. It manages template libraries, active sessions, dark/light themes, and toast notifications efficiently."*

```javascript
// Code Snippet to highlight:
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PROMPT':
      const updated = [action.payload, ...state.prompts];
      localStorage.setItem('prompt_studio_templates', JSON.stringify(updated));
      return { ...state, prompts: updated, activePrompt: action.payload };
    case 'SET_THEME':
      return { ...state, theme: action.payload };
    default:
      return state;
  }
}
```

---

### Question 3: *"How is live AI streaming output simulated on the frontend?"*
**Answer Script:**
> *"In `aiApi.executePromptStream()`, I implemented an asynchronous loop that splits the response string into tokens/words and emits chunks over time using a promise delay helper (`new Promise(r => setTimeout(r, 25))`). A callback function updates local React state incrementally, giving the user a real-world streaming experience identical to Server-Sent Events (SSE) or WebSockets from OpenAI or Gemini APIs."*

---

### Question 4: *"How did you approach responsive design and styling?"*
**Answer Script:**
> *"I built a design system using standard CSS Variables in `src/index.css`. This allowed me to implement a seamless Dark/Light theme toggle by modifying attributes on the root HTML element (`document.documentElement.setAttribute('data-theme', theme)`). For layout, I used CSS Grid (`grid-template-columns: repeat(3, 1fr)`) with media queries to ensure smooth responsiveness from desktop to mobile screens."*

---

## 🛠️ 4. Code Base Overview & Folder Map

- `src/context/AppContext.jsx`: Central state management and persistent localStorage syncing.
- `src/services/aiApi.js`: Interpolation logic, token estimation, and streaming execution.
- `src/components/prompt-studio/PromptLibrary.jsx`: Template listing, search filters, and favorite toggles.
- `src/components/prompt-studio/Playground.jsx`: Model configuration sliders, variable input forms, and streaming terminal output.
- `src/components/prompt-studio/PromptEditor.jsx`: Modal dialog for creating and editing templates.
- `src/index.css`: Glassmorphism design tokens, CSS variables, typography, and button utilities.
