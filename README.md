# ✦ UIForge AI

> The AI-powered UI/UX design platform. Describe any interface. Get production-ready React + Tailwind code in seconds.

![UIForge AI Banner](https://via.placeholder.com/1200x400/050508/8B5CF6?text=UIForge+AI)

## 🚀 What is UIForge AI?

UIForge AI transforms plain English descriptions into beautiful, responsive, production-ready UI designs. No design skills required.

**Example:**
> "Create a luxury ecommerce landing page in dark mode with glassmorphism cards"

UIForge generates:
- ✅ Complete React + Tailwind component
- ✅ Live preview (desktop/tablet/mobile)
- ✅ Design system (colors, typography, spacing)
- ✅ Accessible, responsive HTML
- ✅ Figma-compatible JSON structure

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Tailwind CSS v3, Framer Motion |
| Backend | Python Flask, Flask-JWT |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| AI | OpenAI GPT-4 Turbo |
| Payments | Stripe |
| Infra | Docker, AWS/Vercel |

---

## 🚦 Getting Started

### Prerequisites
- Node.js 20+
- Python 3.11+
- Docker + Docker Compose
- OpenAI API key

### 1. Clone & Configure

```bash
git clone https://github.com/your-org/uiforge-ai.git
cd uiforge-ai

# Backend config
cp backend/.env.example backend/.env
# → Add your OPENAI_API_KEY, DATABASE_URL, etc.
```

### 2. Start with Docker

```bash
docker-compose up --build
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health: http://localhost:5000/api/health

### 3. Manual Setup (No Docker)

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
flask run --port 5000
```

---

## 📁 Project Structure

See [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md) for the complete structure.

---

## 🤖 AI Workflow

```
User Prompt → Prompt Enhancement → Design System Generation
→ Component Architecture → React Code Generation → Live Preview
```

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for full system design.

---

## 💰 Plans

| Plan | Price | Generations |
|------|-------|-------------|
| Free | $0/mo | 5/day |
| Pro | $29/mo | Unlimited |
| Team | $79/mo | Unlimited + API |

---

## 🗺️ Roadmap

- [x] Landing page
- [x] AI generation engine
- [x] Live preview (desktop/tablet/mobile)
- [x] React + Tailwind export
- [x] User dashboard
- [ ] AI Design Analyzer (v1.1)
- [ ] Figma export (v1.1)
- [ ] Template library (v1.2)
- [ ] Team workspace (v1.3)
- [ ] API access (v1.4)

---

## 📄 License

MIT © 2026 UIForge AI
