```javascript
const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');
const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY'); // Replace with your Stripe secret key

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: { user: 'your-email@gmail.com', pass: 'your-app-password' }
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  const mailOptions = {
    from: email,
    to: 's.sadaftuitionclasses.official@gmail.com',
    subject: `Contact Form Submission from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
  };
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      res.json({ success: false });
    } else {
      res.json({ success: true });
    }
  });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // Replace with actual authentication logic (e.g., database check)
  if (username === 'admin' && password === 'admin123') {
    res.json({ success: true, role: 'admin' });
  } else if (username === 'student' && password === 'student123') {
    res.json({ success: true, role: 'student' });
  } else {
    res.json({ success: false, message: 'Invalid credentials' });
  }
});

app.get('/api/notes', (req, res) => {
  const notesData = require('./public/notes_data.js');
  res.json(notesData);
});

app.post('/api/upload-note', (req, res) => {
  const { title, subject, url } = req.body;
  // Simulate saving to notes_data.js (in production, save to a database)
  console.log(`Received note: ${title}, ${subject}, ${url}`);
  res.json({ success: true });
});

app.post('/api/create-checkout-session', async (req, res) => {
  const { items } = req.body;
  const lineItems = items.map(item => {
    if (item.id === 1) {
      return {
        price_data: {
          currency: 'inr',
          product_data: { name: 'Math Workbook' },
          unit_amount: 50000 // ₹500 in paise
        },
        quantity: item.quantity
      };
    } else if (item.id === 2) {
      return {
        price_data: {
          currency: 'inr',
          product_data: { name: 'Science Notes Bundle' },
          unit_amount: 30000 // ₹300 in paise
        },
        quantity: item.quantity
      };
    }
  });
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: 'http://localhost:3000/success.html',
      cancel_url: 'http://localhost:3000/store.html'
    });
    res.json({ id: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
```