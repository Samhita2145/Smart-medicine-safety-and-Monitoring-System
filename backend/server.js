const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const tempRoutes = require('./routes/temperature');
const medsRoutes = require('./routes/medicines');
const settingsRoutes = require('./routes/settings');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/temperature', tempRoutes);
app.use('/api/medicines', medsRoutes);
app.use('/api/settings', settingsRoutes);

// SERVE FRONTEND STATIC FILES
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// ➤ LOAD LOGIN PAGE FIRST (IMPORTANT)
app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'login.html'));
});

app.listen(PORT, () => {
  console.log(`Smart Medicine Box backend listening on port ${PORT}`);
});
