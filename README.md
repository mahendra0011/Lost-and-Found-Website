# 🔍 Lost & Found — MERN Stack

> A full-stack web app to help people report and recover lost items.

---

## 📁 Project Structure

```
lost-and-found/
├── package.json              ← Root scripts (run both together)
│
├── server/                   ← Node.js + Express Backend
│   ├── server.js             ← Entry point, MongoDB connection
│   ├── .env                  ← Environment variables
│   ├── models/
│   │   ├── User.js           ← User schema
│   │   └── Item.js           ← Item schema
│   ├── routes/
│   │   ├── auth.js           ← /api/auth — register, login, me
│   │   └── items.js          ← /api/items — CRUD + search + upload
│   └── middleware/
│       └── auth.js           ← JWT verification middleware
│
└── client/                   ← React Frontend
    └── src/
        ├── App.js            ← Router + protected routes
        ├── index.css         ← Global design system
        ├── context/
        │   └── AuthContext.js    ← Global auth state
        ├── components/
        │   ├── Navbar.js/.css    ← Sticky responsive navbar
        │   └── ItemCard.js/.css  ← Item grid card
        └── pages/
            ├── Home.js/.css      ← Browse + search + filters
            ├── PostItem.js/.css  ← Report lost/found form
            ├── ItemDetail.js/.css← Full item view + contact
            ├── MyItems.js/.css   ← User's own posts + management
            ├── Login.js          ← Login page
            ├── Register.js       ← Register page
            └── Auth.css          ← Shared auth styles
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local) OR MongoDB Atlas (cloud)

### 1. Clone & Install

```bash
git clone <your-repo>
cd lost-and-found

# Install all dependencies
npm run install-all
```

### 2. Configure Environment

Edit `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/lostfound
JWT_SECRET=your_secret_key_here
```

For **MongoDB Atlas**:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/lostfound
```

### 3. Run Both Servers

```bash
# From root folder — runs server + client together
npm install        # installs concurrently
npm run dev
```

Or run separately:
```bash
# Terminal 1 — Backend on port 5000
npm run start-server

# Terminal 2 — Frontend on port 3000
npm run start-client
```

Open: **http://localhost:3000**

---

## 🔌 API Endpoints

### Auth
| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login, receive JWT |
| GET | `/api/auth/me` | Get current user (auth required) |

### Items
| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/items` | Get all items (supports ?type, ?category, ?search, ?status) |
| GET | `/api/items/:id` | Get single item |
| POST | `/api/items` | Create item with image (auth required) |
| PUT | `/api/items/:id/status` | Update status (owner only) |
| DELETE | `/api/items/:id` | Delete item (owner only) |
| GET | `/api/items/user/my-items` | Get logged-in user's items |

---

## ✅ Features

### User
- Register & Login with JWT authentication
- Bcrypt password hashing
- Persistent login via localStorage token

### Items
- Post lost or found items with image upload
- 9 categories: Electronics, Keys, Wallet, Documents, Clothing, Jewelry, Bag, Pet, Other
- Full-text search (title, description, location)
- Filter by type (lost/found), category, status (open/claimed/resolved)
- Contact item poster via call or WhatsApp

### My Posts
- View all your own posts in one place
- Update status: open → claimed → resolved
- Delete posts (removes image file too)

---

## 🎨 Design

- **Dark theme** with warm amber accents (`#f5a623`) and coral (`#e05c3a`)
- **Playfair Display** for headings, **DM Sans** for body text
- Sticky glassmorphism navbar
- Responsive grid layout
- Smooth hover animations and fade-in effects

---

## 🔮 Future Improvements

- [ ] Email notifications when someone responds
- [ ] Google Maps location picker
- [ ] AI image matching for items
- [ ] Real-time chat between users (Socket.io)
- [ ] Admin dashboard to moderate posts
- [ ] Mobile app (React Native)
- [ ] OTP verification for contact numbers
- [ ] Deploy to Render (backend) + Vercel (frontend)

---

## 🌐 Deployment

### Backend → Render
1. Push server folder to GitHub
2. Create Web Service on Render
3. Set environment variables in Render dashboard
4. Build command: `npm install` | Start: `node server.js`

### Frontend → Vercel
1. Push client folder to GitHub
2. Import project on Vercel
3. Set `REACT_APP_API_URL` to your Render backend URL
4. Update axios baseURL in client

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT, bcryptjs |
| File Upload | Multer |
| Styling | Custom CSS with CSS Variables |
