# Balbir Singh - Personal Portfolio Website

A modern, responsive, and minimalist personal portfolio for **Balbir Singh**, highlighting expertise as an **Operations Analyst with skills in U.S. Life Insurance Operations, Customer Service, Telecom Support, Hospitality, AI Tools, Prompt Engineering, and Data Management**.

## Tech Stack

- **Framework**: React 19 + Vite (Next.js / Vercel ready)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Animations**: CSS transitions & micro-interactions
- **Deployment**: Vercel / GitHub Pages / Cloud Run

## Project Features

- 🎯 **Hero Section**: Value proposition with dynamic availability status badge and CTAs
- 📋 **About Section**: Highlighting core operational pillars, SLA governance, and AI exploration
- ⏳ **Interactive Experience Timeline**: Expandable/collapsible entries with verified roles at DXC Technology, Concentrix, Amazon, and luxury hospitality brands
- 🛠️ **Skills Matrix**: Categorized competency matrix without invented percentages
- 🤖 **AI & Digital Skills**: Practical applications of prompt engineering and workflow automation
- 💡 **Project & Concept Showcase**: Deep-dive modals into operational and customer experience exploration
- 🎓 **Education & Certifications**: Academic history, multilingual proficiencies, and professional workshops
- 📄 **Resume Modal & Download**: Print-to-PDF engine and direct link to `/resume.pdf`
- 📬 **Direct Contact Section**: One-click copy email/phone, LinkedIn integration, and email draft composer
- 🌓 **Dark / Light Mode**: Persistent theme toggle matching system preference

## Vercel Deployment Instructions

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Balbir Singh Portfolio"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
   - Import your GitHub repository.
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click **Deploy**.

3. **Adding Your Custom Resume PDF**:
   - Place your finalized resume file named `resume.pdf` into the `/public` directory (`/public/resume.pdf`).
   - Re-deploy or commit to GitHub; the download buttons will automatically serve your PDF file.

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to view the site.
