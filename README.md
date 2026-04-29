# Scaler Persona-Based AI Chatbot

A Next.js application that provides a conversational interface with three distinct AI personas based on Scaler/InterviewBit figures: Anshuman Singh, Abhimanyu Saxena, and Kshitij Mishra.

## Features

- **Three Distinct Personas:** Accurate, well-researched system prompts ensuring each bot sounds like the real person.
- **Modern UI:** Built with Vanilla CSS featuring a premium dark mode, micro-animations, and full mobile responsiveness.
- **Persona Switcher:** Easily toggle between mentors; the conversation state resets automatically.
- **Suggestion Chips:** Quick-start questions tailored to each persona's expertise.
- **Markdown Support:** The AI responses support formatted text and code blocks.
- **Typing Indicator:** Visual feedback while the Gemini API is generating a response.

## Tech Stack

- Next.js 14 (App Router)
- React
- Vanilla CSS (CSS Modules)
- Google Gemini API (`@google/generative-ai`)
- `react-markdown`

## Local Setup Instructions

1. **Clone the repository** (or download the files).
2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`
3. **Set up Environment Variables:**
   - Copy the `.env.example` file to `.env.local`
   - Add your Google Gemini API key:
     \`\`\`env
     GEMINI_API_KEY=your_actual_api_key_here
     \`\`\`
4. **Run the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`
5. **Open the App:** Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

This application is ready to be deployed to Vercel.

1. Push this code to a public GitHub repository.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import your GitHub repository.
4. **Crucial Step:** In the Vercel deployment settings, under "Environment Variables", add:
   - Key: \`GEMINI_API_KEY\`
   - Value: \`[Your Gemini API Key]\`
5. Click **Deploy**.

## Assignment Artifacts
- \`prompts.md\`: Contains the annotated system prompts for all three personas.
- \`reflection.md\`: Contains the 300-500 word reflection on the GIGO principle.
