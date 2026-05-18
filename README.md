# 🌌 My 3D Portfolio

![TypeScript](https://img.shields.io/badge/TypeScript-96.9%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000?style=for-the-badge&logo=vercel&logoColor=white)

An immersive, AI-powered **3D portfolio** built with React, Three.js, and the Gemini API — designed to showcase my Computer Science skills through a fully interactive browser-based 3D experience.

---

## 🔗 Live Demo

👉 [my3dportfolio-dun.vercel.app](https://my3dportfolio-dun.vercel.app)

---

## ✨ Features

- **Interactive 3D Scene** — Built with `@react-three/fiber` and `@react-three/drei`
- **Post-Processing Effects** — Visual polish via `@react-three/postprocessing`
- **Smooth Animations** — Powered by GSAP and Motion (Framer Motion)
- **AI Integration** — Uses the Google Gemini API (`@google/genai`)
- **TypeScript First** — Fully typed codebase for reliability and scalability
- **Tailwind CSS v4** — Utility-first styling with the latest Tailwind
- **Vite 6** — Lightning-fast dev server and build tool

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| 3D Rendering | Three.js, @react-three/fiber, @react-three/drei |
| Post-Processing | @react-three/postprocessing, postprocessing |
| Animations | GSAP 3, Motion (Framer Motion) |
| AI | Google Gemini API (`@google/genai`) |
| Styling | Tailwind CSS v4 |
| Build Tool | Vite 6 |
| Backend | Express.js + better-sqlite3 |
| Deployment | Vercel |

---

## 📁 Project Structure

```
my3dportfolio/
├── public/               # Static assets (models, textures, etc.)
├── src/                  # Main source code
│   ├── components/       # React & 3D components
│   ├── hooks/            # Custom React hooks
│   └── utils/            # Utility/helper functions
├── .env.example          # Environment variable template
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Google Gemini API key](https://ai.google.dev/)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/naqqash-max/my3dportfolio.git

# 2. Navigate into the project directory
cd my3dportfolio

# 3. Install dependencies
npm install

# 4. Set up environment variables
cp .env.example .env.local
# Then open .env.local and add your Gemini API key:
# GEMINI_API_KEY=your_api_key_here

# 5. Start the development server
npm run dev
```

Open your browser at `http://localhost:3000`

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run clean` | Remove the `dist/` folder |
| `npm run lint` | TypeScript type-check (no emit) |

---

## 🔐 Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_google_gemini_api_key_here
```

> See `.env.example` for a reference template.

---

## 🎮 Controls & Navigation

| Action | Control |
|---|---|
| Rotate scene | Click + Drag |
| Zoom in / out | Scroll wheel |
| Interact with objects | Click on 3D elements |

---

## 📦 Key Dependencies

```json
"@react-three/fiber": "^9.5.0"
"@react-three/drei": "^10.7.7"
"three": "^0.183.1"
"gsap": "^3.14.2"
"@google/genai": "^1.29.0"
"motion": "^12.23.24"
"tailwindcss": "^4.1.14"
```

---

## 🧠 What I Learned

- Integrating **Three.js** seamlessly into a React component model via `@react-three/fiber`
- Applying **post-processing effects** (bloom, depth of field) in WebGL
- Building and orchestrating **complex GSAP animation timelines** in 3D space
- Connecting a **Gemini AI backend** to a 3D frontend interface
- Structuring a production-grade **TypeScript + Vite** project
- Deploying a full-stack creative app to **Vercel**

---

## 🚀 Deployment

This project is deployed on **Vercel**. To deploy your own fork:

1. Push your code to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add `GEMINI_API_KEY` in the Vercel environment variables settings
4. Deploy!

---

## 📬 Contact

- **GitHub:** [@naqqash-max](https://github.com/naqqash-max)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">Made with ❤️, Three.js, and a lot of WebGL by <strong>naqqash-max</strong></p>
