require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const { connectDatabase } = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(mongoSanitize());

app.use('/api/v1', apiRoutes);

const clientPublicPath = path.join(__dirname, '../../client/public');
app.use(express.static(clientPublicPath));

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({ message: err.message || 'Внутрішня помилка сервера' });
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 StyleFlow PWA успішно запущено!`);
    console.log(`👉 Відкрийте у браузері: http://localhost:${PORT}`);
    console.log(`👉 Перевірка REST API:   http://localhost:${PORT}/api/v1/products\n`);
  });
});