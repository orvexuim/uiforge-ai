# UIForge AI — Complete Folder Structure

```
uiforge-ai/
├── frontend/                          # React + Vite app
│   ├── public/
│   │   ├── favicon.ico
│   │   └── og-image.png
│   ├── src/
│   │   ├── App.jsx                   # Root router
│   │   ├── main.jsx                  # React entry point
│   │   ├── styles/
│   │   │   └── globals.css           # Tailwind base + custom CSS
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx        # Fixed top nav
│   │   │   │   └── Footer.jsx        # Site footer
│   │   │   ├── sections/
│   │   │   │   ├── HeroSection.jsx   # Hero with AI prompt input
│   │   │   │   ├── FeaturesSection.jsx
│   │   │   │   ├── LiveDemoSection.jsx
│   │   │   │   ├── TestimonialsSection.jsx
│   │   │   │   ├── PricingSection.jsx
│   │   │   │   ├── FAQSection.jsx
│   │   │   │   └── CTASection.jsx
│   │   │   ├── ui/
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   └── LoadingSpinner.jsx
│   │   │   └── dashboard/
│   │   │       ├── Sidebar.jsx
│   │   │       ├── ProjectCard.jsx
│   │   │       ├── GenerationHistory.jsx
│   │   │       └── ExportPanel.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx       # Main marketing page
│   │   │   ├── GeneratorPage.jsx     # Core AI generator UI
│   │   │   ├── Dashboard.jsx         # User dashboard
│   │   │   ├── AuthPage.jsx          # Login / Signup
│   │   │   └── PricingPage.jsx
│   │   ├── hooks/
│   │   │   ├── useGenerate.js        # AI generation hook
│   │   │   ├── useAuth.js            # Auth state
│   │   │   ├── useProjects.js        # CRUD projects
│   │   │   └── useExport.js          # Export utilities
│   │   ├── lib/
│   │   │   ├── api.js                # Axios API client
│   │   │   ├── auth.js               # Auth utilities
│   │   │   └── utils.js              # General helpers
│   │   └── store/
│   │       ├── authStore.js          # Zustand auth
│   │       └── generatorStore.js     # Generator state
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
│
├── backend/                          # Python Flask API
│   ├── app.py                        # Flask app factory
│   ├── models/
│   │   ├── __init__.py
│   │   ├── user.py                   # User model
│   │   ├── project.py                # Project model
│   │   └── generation.py             # Generation log model
│   ├── routes/
│   │   ├── auth.py                   # /api/auth/*
│   │   ├── generate.py               # /api/generate/*
│   │   ├── projects.py               # /api/projects/*
│   │   ├── analyze.py                # /api/analyze/*
│   │   └── export.py                 # /api/export/*
│   ├── services/
│   │   ├── ai_service.py             # OpenAI integration
│   │   ├── auth_service.py           # JWT + OAuth
│   │   ├── export_service.py         # Code export
│   │   └── stripe_service.py         # Payments
│   ├── middleware/
│   │   ├── rate_limiter.py           # Redis rate limiting
│   │   └── auth_middleware.py        # JWT validation
│   ├── requirements.txt
│   └── .env.example
│
├── docs/
│   ├── ARCHITECTURE.md               # System architecture
│   ├── FOLDER_STRUCTURE.md           # This file
│   └── API.md                        # API documentation
│
├── docker-compose.yml                # Local dev environment
└── README.md
```
