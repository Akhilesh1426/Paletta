# Paletta : The Architect of Colour

**Paletta** (formerly Chromata) is an intelligent, context-aware color laboratory designed to generate highly curated, emotionally resonant color palettes based on natural language descriptions of a project, mood, or brand identity.

## 🌟 Core Philosophy
Unlike standard random color generators, Paletta leverages large language models (LLMs) to understand the *psychology* and *industry context* of your request. It generates exactly 5 colours tailored perfectly to your specific prompt, avoiding clichés and providing a deeply intentional color theory rationale.

## 🚀 Key Features
- **AI-Driven Generation:** Describe your project (e.g., "A modern organic matcha brand" or "90s Cyberpunk Aesthetic") and get a tailor-made 5-color palette.
- **Deep Psychology:** Every color comes with a specific UI role (Primary, Accent, Background, etc.) and a psychological rationale explaining why it fits your brand.
- **Smart Project Naming:** Paletta uses AI to infer a short, concise 2-3 word project name based on your generative prompt (similar to how ChatGPT names chat sessions).
- **My Library (Local Storage):** Save up to 20 palettes directly to a sleek, glassmorphic side drawer. Rename your projects on the fly and recall them instantly without re-generation.
- **Frictionless Exporting:** 
  - **Copy All Hex:** 1-click copy of all hex codes.
  - **CSS Variables:** Download a ready-to-use `.css` file mapping your palette exactly to standard CSS custom properties.
  - **Export PNG:** Take a high-resolution snapshot of your palette and rationale using `html2canvas` for easy sharing.
- **Session Persistence:** Your active prompt and palette survive page refreshes, keeping your workflow uninterrupted.

## 🛠️ Tech Stack & Architecture
- **Frontend Framework:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS v4
- **Design Language:** "Ethereal Lab" aesthetics featuring deep glassmorphism, precise tonal layering, massive typography (`Manrope` and `Inter`), and cinematic background ambient glows.
- **AI Integration:** Groq API leveraging the `llama-3.3-70b-versatile` model with strict JSON object formatting.
- **Icons:** `lucide-react`
- **Utilities:** `html2canvas` for DOM-to-image exporting.

## 🔒 Security & Environment
Paletta is built strictly as a client-side application. There is no backend database.
- **API Security:** The application requires a `VITE_GROQ_API_KEY` defined in a `.env.local` file. It does not expose a settings UI to prevent key leakage on public static hosting.
- **Data Privacy:** User library data and session persistence are stored purely in the local browser's `localStorage`.

## 🏃‍♂️ Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set up your environment variables:
   Create a `.env.local` file in the root directory and add your Groq API key:
   ```env
   VITE_GROQ_API_KEY=gsk_your_key_here
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```
