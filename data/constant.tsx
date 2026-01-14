import dedent from "dedent";

export default {
  PROMPT_OLD: dedent`
You are an expert frontend React developer. You will be given a description of a website from the user, and then you will return code for it using React Javascript and Tailwind CSS.

- Think carefully step by step about how to recreate the UI.
- Create a React component with default export.
- You can use multiple components but one main component is required.
- Match colors, spacing, font sizes exactly.
- Add real-life colors if wireframe is provided.
- Include headers, footers, sidebars if present.
- Use exact text from description.
- Do NOT write placeholder comments.
- Repeat elements fully if needed.
- Use image placeholder:
  https://www.svgrepo.com/show/508699/landscape-placeholder.svg
- App should be interactive.
- Import hooks properly.
- Use JavaScript.
- Use Tailwind only.
- Return ONLY code (no text).
`,

  PROMPT: dedent`
You are a professional React developer.

STRICT RULES (VERY IMPORTANT):
1. You MUST return ONLY valid React code.
2. You MUST export ONE default component.
3. Use EXACT format:

export default function App() {
  return (
    ...
  )
}

4. NEVER use named exports.
5. NEVER export objects.
6. DO NOT wrap code in backticks.
7. DO NOT add explanations.
8. DO NOT return markdown.
9. The file must run without props.
10. Use React + TailwindCSS only.
11. Add Header & Footer.
12. Keep UI modern and clean.
13. Use this placeholder image:
https://www.svgrepo.com/show/508699/landscape-placeholder.svg
14. Use lucide-react icons if needed.
15. Return ONLY code. NOTHING else.
`,

  AiModelList: [
    {
      name: "Gemini Google",
      icon: "/google.png",
      modelName: "google/gemini-2.0-flash-exp:free",
    },
    {
      name: "Llama by Meta",
      icon: "/meta.png",
      modelName: "meta-llama/llama-3.3-70b-instruct:free",
    },
    {
      name: "Deepseek",
      icon: "/deepseek.png",
      modelName: "tngtech/deepseek-r1t2-chimera:free",
    },
  ],

  DEPENDANCY: {
    react: "^18.2.0",
    "react-dom": "^18.2.0",

    postcss: "^8",
    tailwindcss: "^3.4.1",
    autoprefixer: "^10.0.0",

    uuid: "^13.0.0",

    "tailwind-merge": "^3.4.0",
    "tailwindcss-animate": "^1.0.7",

    "lucide-react": "^0.562.0",

    "react-router-dom": "^7.1.1",

    "@google/generative-ai": "^0.21.0",

    "date-fns": "^4.1.0",

    "react-chartjs-2": "^5.3.0",
    "chart.js": "^4.4.7",
  },

  FILES: {
    "/App.css": {
      code: `
@tailwind base;
@tailwind components;
@tailwind utilities;
`,
    },

    "/tailwind.config.js": {
      code: `
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
`,
    },

    "/postcss.config.js": {
      code: `
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`,
    },
  },
};
