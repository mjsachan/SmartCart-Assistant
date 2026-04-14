# 🛒 SmartCart Assistant

SmartCart Assistant is an AI-powered chat and smart product recommendation system that combines Google Gemini AI with a MongoDB-based product search engine.

It allows users to chat naturally, upload images, and instantly receive relevant product suggestions from a structured database.

---

## 🚀 Features

- 💬 AI Chat using Google Gemini API
- 🧠 Smart keyword extraction from user prompts
- 🛒 Product search from MongoDB database
- 📎 Image upload support (vision input)
- ⚡ Real-time chat UI with typing animation
- 💾 Chat history stored in MongoDB
- 🔍 Hybrid search (keywords + fuzzy matching)
- 🌙 Modern dark-themed UI

---

## 🏗️ Tech Stack

### Frontend
- HTML5
- CSS3 (Custom UI)
- JavaScript (Vanilla)
- Marked.js (Markdown rendering)
- DOMPurify (Security sanitization)

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose

### AI
- Google Gemini API (gemini-1.5-flash / pro)

---

## 📂 Project Structure
/public
├── index.html
├── styles.css
├── script.js

/server
├── server.js
├── models/
│ ├── User.js
│ ├── Chat.js
│ ├── Product.js


---

## ⚙️ Installation

### 1. Clone repo
```bash
https://github.com/mjsachan/SmartCart-Assistant.git
npm install
node server.js
