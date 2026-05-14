# Heyou — Digital Agency Website

A full-stack MERN (MongoDB, Express, React, Node.js) digital agency website inspired by [afternow.co](https://afternow.co). Built with production-grade code, clean design, and a complete CMS-ready backend.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))

### 2. Clone & Install
```bash
git clone <your-repo>
cd heyou

# Install all dependencies (root + client)
npm run install-all
```

### 3. Environment Setup
```bash
cp .env.example .env
# Edit .env with your MongoDB URI and other settings
```

### 4. Seed the Database (optional)
```bash
npm run seed
```

### 5. Run in Development
```bash
npm run dev
# Client: http://localhost:3000
# Server: http://localhost:5000
```

### 6. Build for Production
```bash
npm run build
NODE_ENV=production npm run server
```

---

## 🗂 Project Structure

```
heyou/
├── server/                    # Express + MongoDB API
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── models/
│   │   ├── Project.js         # Case study model
│   │   └── index.js           # Service, Testimonial, Journal, Client, Contact
│   ├── routes/
│   │   ├── projects.js        # GET/POST/PUT/DELETE /api/projects
│   │   ├── services.js        # GET/POST /api/services
│   │   ├── testimonials.js    # GET/POST /api/testimonials
│   │   ├── journal.js         # GET/POST /api/journal
│   │   ├── clients.js         # GET /api/clients
│   │   ├── contact.js         # POST /api/contact
│   │   └── auth.js            # POST /api/auth/login
│   ├── middleware/
│   │   └── auth.js            # JWT protect middleware
│   ├── controllers.js         # All route handler logic
│   ├── seed.js                # Database seeder
│   └── index.js               # Express app entry
│
├── client/                    # React frontend
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Navbar/        # Fixed nav with mobile menu
│       │   ├── Hero/          # Full-page hero section
│       │   ├── Work/          # Case studies grid
│       │   ├── Clients/       # Scrolling ticker + stats
│       │   ├── Services/      # Accordion + sticky panel
│       │   ├── Testimonials/  # Auto-playing carousel
│       │   ├── Journal/       # Blog post grid
│       │   ├── CTA/           # Call-to-action section
│       │   └── Footer/        # Full footer with nav
│       ├── pages/
│       │   ├── Home.jsx
│       │   ├── WorkPage.jsx
│       │   ├── ServicesPage.jsx
│       │   ├── AboutPage.jsx
│       │   ├── JournalPage.jsx
│       │   ├── ContactPage.jsx
│       │   └── NotFound.jsx
│       ├── hooks/
│       │   └── useFetch.js    # Generic data fetching hook
│       ├── utils/
│       │   └── api.js         # Axios API wrapper
│       ├── styles/
│       │   └── global.css     # Design tokens + global styles
│       ├── App.jsx            # Router setup
│       └── index.js           # React entry point
│
├── .env.example               # Environment template
├── package.json               # Root scripts + server deps
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint                    | Auth | Description              |
|--------|-----------------------------|------|--------------------------|
| GET    | /api/projects               | No   | List all projects        |
| GET    | /api/projects/:slug         | No   | Single project           |
| POST   | /api/projects               | Yes  | Create project           |
| PUT    | /api/projects/:id           | Yes  | Update project           |
| DELETE | /api/projects/:id           | Yes  | Delete project           |
| GET    | /api/services               | No   | List services            |
| POST   | /api/services               | Yes  | Create service           |
| GET    | /api/testimonials           | No   | List testimonials        |
| GET    | /api/journal                | No   | List posts               |
| GET    | /api/journal/:slug          | No   | Single post              |
| POST   | /api/journal                | Yes  | Create post              |
| GET    | /api/clients                | No   | List client logos        |
| POST   | /api/contact                | No   | Submit enquiry           |
| GET    | /api/contact                | Yes  | List enquiries (admin)   |
| POST   | /api/auth/login             | No   | Admin login              |

---

## 🎨 Design System

- **Fonts**: Syne (display) + DM Sans (body) via Google Fonts
- **Colors**: Near-black `#0A0A0A`, cream `#F5F3EE`, lime `#C8FF00` accent
- **Grain overlay**: Subtle noise texture on hero
- **Animations**: CSS `fadeUp` staggered reveals, scroll indicator pulse
- **Ticker**: CSS `@keyframes ticker` infinite scroll

---

## 🧰 Tech Stack

| Layer       | Technology                      |
|-------------|----------------------------------|
| Frontend    | React 18, React Router v6        |
| Styling     | Pure CSS (no frameworks)         |
| HTTP Client | Axios                            |
| Backend     | Express.js 4                     |
| Database    | MongoDB + Mongoose               |
| Auth        | JWT (jsonwebtoken)               |
| Password    | bcryptjs                         |
| Dev Tools   | Nodemon, Concurrently            |

---

## 📧 Contact Form

Submissions are saved to MongoDB. To enable email notifications, configure SMTP in `.env` and add Nodemailer send logic inside `server/controllers.js → submitContact`.

---

## 🚢 Deployment

**Recommended**: Deploy to [Railway](https://railway.app) or [Render](https://render.com)

1. Set `NODE_ENV=production` and `MONGO_URI` in environment
2. Run `npm run build` — Express will serve the React build
3. Start with `npm run server`
