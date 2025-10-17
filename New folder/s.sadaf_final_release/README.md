
S. Sadaf Tuition Classes - Final Release
=======================================

What's included:
- Static site (HTML/CSS/JS) updated with a modern kid-friendly theme.
- Admin panel (admin_dashboard.html) to upload:
  - Gallery images
  - Notes (PDF/DOCX)
  - Quizzes (JSON or file)
  - Testimonials (text + image)
- Node.js backend (server.js) using Express + Multer that stores uploads under /uploads.
- package.json to run server locally.

Quick local run (development)
-----------------------------
1. Extract this project folder.
2. Open terminal inside project folder.
3. Install dependencies:
   npm install
4. Start server:
   npm start
5. Open in browser:
   http://localhost:3000/
   Admin page: http://localhost:3000/admin_dashboard.html
   Default admin password: sadafadmin2025

Hinglish step-by-step (simple)
------------------------------
1) ZIP ko extract karlo apne computer pe.
2) Folder me jaake terminal khol lo.
3) Type karo:
   npm install
   npm start
4) Browser me jaake http://localhost:3000/admin_dashboard.html kholo.
5) Login karo (password = sadafadmin2025).
6) Gallery/Notes/Quiz/Testimonial upload karne ke liye admin panel ka use karo.
7) Agar production pe rakhna ho to Render ya Railway pe deploy karna recommended hai.

Notes:
- For production storage persistence, use Cloudflare R2 or AWS S3 (recommended) instead of server local disk.
- Change ADMIN_PASS env var before deploying to production.

