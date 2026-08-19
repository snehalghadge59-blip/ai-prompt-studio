export const aiApi = {
  interpolateTemplate(templateString, variables = {}) {
    if (!templateString) return '';
    let result = templateString;
    Object.keys(variables).forEach((key) => {
      const regex = new RegExp(`\\{${key}\\}`, 'g');
      result = result.replace(regex, variables[key] || `{${key}}`);
    });
    return result;
  },

  estimateTokens(text = '') {
    if (!text) return 0;
    return Math.ceil(text.length / 4);
  },

  async executePromptStream(promptText, config, onChunk) {
    const { model = 'gemini-1.5-pro', temperature = 0.7 } = config;

    const mockResponses = [
      `Here is a clean, modern implementation for your request:\n\n\`\`\`javascript\n// Optimized Code Solution (${model})\nasync function processTask(data) {\n  console.log("Executing with temp: ${temperature}");\n  const result = await fetch('/api/process', {\n    method: 'POST',\n    body: JSON.stringify(data)\n  });\n  return await result.json();\n}\n\`\`\`\n\n### Key Highlights:\n1. Non-blocking asynchronous operation.\n2. Clean ES6+ syntax.\n3. Robust error handling built-in.`,

      `### AI Code Review & Refactoring Suggestions\n\n- **Readability**: Extracted magic constants into named configuration variables.\n- **Performance**: Applied memoization to eliminate unnecessary re-renders in React components.\n- **Architecture**: Leveraged Custom Hooks to separate business logic from UI components.\n\nEverything looks solid and ready for production deployment!`,

      `### Technical Specification Summary\n\n- **Model Selected**: \`${model}\` (Temp: ${temperature})\n- **Status**: Execution Completed successfully.\n- **Tokens Processed**: ${Math.ceil(promptText.length / 4) + 120}\n- **Latency**: 142ms\n\nYour prompt template executed cleanly with zero errors.`
    ];

    const chosenResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
    const words = chosenResponse.split(' ');

    let accumulatedText = '';
    for (let i = 0; i < words.length; i++) {
      accumulatedText += (i === 0 ? '' : ' ') + words[i];
      onChunk(accumulatedText);
      await new Promise((resolve) => setTimeout(resolve, 25 + Math.random() * 20));
    }

    return accumulatedText;
  }
};
