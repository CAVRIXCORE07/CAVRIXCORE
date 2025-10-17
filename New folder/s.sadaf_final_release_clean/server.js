
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const ROOT = __dirname;
const UPLOADS = path.join(ROOT, 'uploads');

// Ensure uploads folders exist
['gallery','notes','quizzes','testimonials','raw'].forEach(d=> {
  const p = path.join(UPLOADS,d);
  if(!fs.existsSync(p)) fs.mkdirSync(p,{ recursive: true });
});

// Serve static site files and uploads
app.use('/', express.static(ROOT));
app.use('/uploads', express.static(UPLOADS));

// Simple in-memory admin token (not persistent)
let ADMIN_PASSWORD = process.env.ADMIN_PASS || 'sadafadmin2025';
let adminToken = null;

// Multer storage for local disk
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, req._uploadDest || UPLOADS);
  },
  filename: function (req, file, cb) {
    const safeName = Date.now() + '-' + file.originalname.replace(/\s+/g,'_');
    cb(null, safeName);
  }
});
const upload = multer({ storage: storage });

// Admin login - returns a simple token
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({error:'Password required'});
  if (password === ADMIN_PASSWORD) {
    adminToken = crypto.randomBytes(24).toString('hex');
    return res.json({ success: true, token: adminToken });
  } else {
    return res.status(401).json({ success: false, error: 'Invalid password' });
  }
});

// Middleware to check admin token
function checkAdmin(req, res, next) {
  const token = req.headers['x-admin-token'] || req.body.token || req.query.token;
  if (token && adminToken && token === adminToken) return next();
  return res.status(401).json({ error: 'Unauthorized - provide valid admin token' });
}

// Upload gallery images (multiple)
app.post('/api/upload/gallery', (req, res, next) => {
  req._uploadDest = path.join(UPLOADS, 'gallery');
  next();
}, upload.array('galleryFiles', 20), (req, res) => {
  const files = (req.files || []).map(f => ({ filename: f.filename, url: `/uploads/gallery/${f.filename}` }));
  res.json({ success: true, files });
});

// Upload notes (single file)
app.post('/api/upload/notes', (req, res, next) => {
  req._uploadDest = path.join(UPLOADS, 'notes');
  next();
}, upload.single('noteFile'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const file = req.file;
  res.json({ success: true, file: { filename: file.filename, url:`/uploads/notes/${file.filename}` } });
});

// Upload quiz - accept JSON (raw) or file
app.post('/api/upload/quiz', (req, res, next) => {
  // If JSON body contains quiz data
  if (req.is('application/json') && req.body && Object.keys(req.body).length) {
    const fname = 'quiz-' + Date.now() + '.json';
    const dest = path.join(UPLOADS, 'quizzes', fname);
    fs.writeFileSync(dest, JSON.stringify(req.body, null, 2));
    return res.json({ success: true, file: { filename: fname, url: `/uploads/quizzes/${fname}` }});
  } else {
    req._uploadDest = path.join(UPLOADS, 'quizzes');
    next();
  }
}, upload.single('quizFile'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No quiz file uploaded' });
  res.json({ success: true, file: { filename: req.file.filename, url:`/uploads/quizzes/${req.file.filename}` } });
});

// Upload testimonial (text + optional image)
app.post('/api/upload/testimonial', (req, res, next) => {
  req._uploadDest = path.join(UPLOADS, 'testimonials');
  next();
}, upload.single('image'), (req, res) => {
  const { name, text } = req.body;
  const image = req.file ? `/uploads/testimonials/${req.file.filename}` : null;
  const entry = { id: Date.now().toString(), name: name || 'Anonymous', text: text || '', image, date: new Date().toISOString() };

  const tfile = path.join(UPLOADS, 'testimonials', 'testimonials.json');
  let arr = [];
  if (fs.existsSync(tfile)) {
    try { arr = JSON.parse(fs.readFileSync(tfile)); } catch(e){ arr = []; }
  }
  arr.unshift(entry);
  fs.writeFileSync(tfile, JSON.stringify(arr, null, 2));
  res.json({ success: true, entry });
});

// Protected routes - only accessible with admin token
app.post('/api/admin/upload/gallery', checkAdmin, (req, res, next) => {
  req._uploadDest = path.join(UPLOADS, 'gallery');
  next();
}, upload.array('galleryFiles', 20), (req, res) => {
  const files = (req.files || []).map(f => ({ filename: f.filename, url: `/uploads/gallery/${f.filename}` }));
  res.json({ success: true, files });
});

// List endpoints
app.get('/api/gallery', (req, res) => {
  const dir = path.join(UPLOADS, 'gallery');
  const items = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f=> !f.startsWith('.')).map(f=> ({ filename: f, url: `/uploads/gallery/${f}` })) : [];
  res.json(items);
});
app.get('/api/notes', (req, res) => {
  const dir = path.join(UPLOADS, 'notes');
  const items = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f=> !f.startsWith('.')).map(f=> ({ filename: f, url: `/uploads/notes/${f}` })) : [];
  res.json(items);
});
app.get('/api/quizzes', (req, res) => {
  const dir = path.join(UPLOADS, 'quizzes');
  const items = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f=> !f.startsWith('.')).map(f=> ({ filename: f, url: `/uploads/quizzes/${f}` })) : [];
  res.json(items);
});
app.get('/api/testimonials', (req, res) => {
  const tfile = path.join(UPLOADS, 'testimonials', 'testimonials.json');
  if (fs.existsSync(tfile)) {
    try {
      const arr = JSON.parse(fs.readFileSync(tfile));
      return res.json(arr);
    } catch(e) { return res.json([]); }
  }
  return res.json([]);
});

// Simple admin-protected delete file endpoint
app.delete('/api/admin/delete', checkAdmin, (req, res) => {
  const { type, filename } = req.body;
  if (!type || !filename) return res.status(400).json({ error: 'type and filename required' });
  const allowed = ['gallery','notes','quizzes','testimonials'];
  if (!allowed.includes(type)) return res.status(400).json({ error: 'invalid type' });
  const target = path.join(UPLOADS, type, filename);
  if (fs.existsSync(target)) {
    fs.unlinkSync(target);
    // If testimonial deletion, also remove from testimonials.json by id or filename
    if (type === 'testimonials') {
      const tfile = path.join(UPLOADS, 'testimonials', 'testimonials.json');
      if (fs.existsSync(tfile)) {
        try {
          let arr = JSON.parse(fs.readFileSync(tfile));
          arr = arr.filter(it => String(it.id) !== String(filename) && it.filename !== filename);
          fs.writeFileSync(tfile, JSON.stringify(arr, null, 2));
        } catch(e){}
      }
    }
    return res.json({ success: true });
  } else return res.status(404).json({ error: 'file not found' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server running on port', PORT));
