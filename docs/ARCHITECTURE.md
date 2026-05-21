# UIForge AI — Complete Platform Architecture

## 🏗️ Product Vision
UIForge AI is a premium AI-powered SaaS platform that transforms plain English descriptions into production-ready UI/UX designs with React + Tailwind code export.

---

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│   React + Tailwind + Framer Motion (Vite / Next.js)        │
└────────────────────────┬────────────────────────────────────┘
                         │ REST / WebSocket
┌────────────────────────▼────────────────────────────────────┐
│                        API LAYER                            │
│   Python Flask (REST API + WebSocket for live streaming)   │
│   JWT Auth + Rate Limiting + Redis Cache                   │
└──────┬─────────────┬──────────────┬──────────────┬─────────┘
       │             │              │              │
   ┌───▼───┐   ┌─────▼────┐  ┌─────▼────┐  ┌────▼─────┐
   │  AI   │   │  Users   │  │Projects  │  │Payments  │
   │Service│   │  Service │  │ Service  │  │ Service  │
   │OpenAI │   │  Auth    │  │  CRUD    │  │ Stripe   │
   └───────┘   └──────────┘  └──────────┘  └──────────┘
                         │
┌────────────────────────▼────────────────────────────────────┐
│                       DATA LAYER                            │
│   PostgreSQL (Primary) + Redis (Cache) + S3 (Assets)       │
└─────────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

### users
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  avatar_url TEXT,
  provider VARCHAR(50) DEFAULT 'email',
  plan VARCHAR(20) DEFAULT 'free',
  generations_today INT DEFAULT 0,
  last_reset_date DATE DEFAULT CURRENT_DATE,
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### projects
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  prompt TEXT NOT NULL,
  generated_html TEXT,
  generated_css TEXT,
  generated_react TEXT,
  tailwind_config JSONB,
  design_system JSONB,
  thumbnail_url TEXT,
  status VARCHAR(50) DEFAULT 'generated',
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### generations
```sql
CREATE TABLE generations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  project_id UUID REFERENCES projects(id),
  prompt TEXT NOT NULL,
  model_used VARCHAR(100),
  tokens_used INT,
  generation_time_ms INT,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

### exports
```sql
CREATE TABLE exports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id),
  user_id UUID REFERENCES users(id),
  format VARCHAR(50),
  file_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🤖 AI Workflow

```
User Prompt
    │
    ▼
Prompt Enhancer (GPT-4)
→ Adds design tokens, context, constraints
    │
    ▼
Design System Generator (GPT-4)
→ Colors, Typography, Spacing, Components
    │
    ▼
Layout Architect (GPT-4)
→ Section structure, Component hierarchy
    │
    ▼
Code Generator (GPT-4)
→ React + Tailwind JSX
    │
    ▼
Quality Validator
→ Accessibility check, responsiveness
    │
    ▼
Live Preview Renderer
→ Iframe sandbox rendering
```

---

## 💰 Monetization Strategy

| Plan     | Price    | Generations | Features |
|----------|----------|-------------|---------|
| Free     | $0/mo    | 5/day       | Basic templates, HTML export |
| Pro      | $29/mo   | Unlimited   | All exports, faster AI, premium templates |
| Team     | $79/mo   | Unlimited   | Team workspace, API access |
| Enterprise | Custom | Unlimited   | White-label, custom integrations |

---

## 📊 MVP Roadmap

### Phase 1 — MVP (Week 1-2)
- [ ] Landing page
- [ ] Auth (email + Google)
- [ ] AI prompt → HTML/CSS generation
- [ ] Live preview
- [ ] Basic project save

### Phase 2 — Core Product (Week 3-4)
- [ ] React + Tailwind export
- [ ] Dashboard with project history
- [ ] Design system panel
- [ ] Mobile/tablet preview

### Phase 3 — Growth (Month 2)
- [ ] Stripe payments
- [ ] AI design analyzer
- [ ] Template library
- [ ] Figma export

### Phase 4 — Scale (Month 3+)
- [ ] Team features
- [ ] API access
- [ ] White-label
- [ ] Marketplace
