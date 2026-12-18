const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const VERSION = '2.0.0';

app.get('/health', (req, res) => res.json({ status: 'UP' }));

app.get('/', (req, res) => res.json({
  message: 'Jenkins ile otomatik deployment başarılı',
  version: VERSION,
}));

if (require.main === module) {
  app.listen(PORT, () => console.log(`Uygulama ${PORT} portunda çalışıyor`));
}

module.exports = app;
