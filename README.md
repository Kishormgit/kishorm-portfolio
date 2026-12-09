# Kishor M — Developer Portfolio V3

A responsive portfolio built with the Next.js App Router, Tailwind CSS, and Motion for React (formerly Framer Motion). This version uses an ivory and rust editorial layout, a three-project interactive explorer with animated diagrams, a scroll progress indicator, a work and education timeline, and expanded case studies. Keyboard controls and reduced-motion preferences are supported. V3 adds a standalone Skills section with technical categories, examples from the projects, and an AI toolkit.

## Run on Windows
1. Extract the ZIP.
2. Open the extracted **kishor-portfolio-v3** folder in VS Code or Antigravity.
3. Open **Terminal → New Terminal**, then run:

   npm ci
   npm run dev

   If installing without a lockfile, use `npm install` instead of `npm ci`.
4. Open http://localhost:3000 in your browser. Press Ctrl+C in the terminal to stop the server.

Use Node.js 20.9 or newer (Node 22 works). If PowerShell blocks npm.ps1, choose **Command Prompt** as your terminal profile and run the same commands.

## Make it yours
- `data/portfolio.js`: edit your title, links, projects, case studies, skills, and AI tools.
- `app/page.jsx`: section layout, navigation, project cards, and contact.
- `app/globals.css`: colors, responsive layout, and hover styles.
- `components/motion.jsx`: entrance and scroll animation settings.
- `components/showcase.jsx`: project switching, illustrations, mouse spotlight, and scroll progress.
- `public/projects/`: the bundled graphics are **illustrations**, not screenshots. To use a real screenshot, put it here and add an `image` field to the corresponding project, for example `image: "/projects/smcc.webp"`. Use demo data or remove sensitive details from CRM screenshots. The website updates the visual caption automatically.
- To show a résumé download, put your PDF at `public/resume.pdf`, then set `resume: "/resume.pdf"` in `data/portfolio.js`. Until then, the hero shows a GitHub button.

## Production
Run `npm run build`, then `npm start`. To deploy to Vercel, push this folder to your GitHub repository, import it in Vercel as a Next.js project, and deploy. No API keys or backend configuration are required. Review the contact links and any real project screenshots before making it public.
