const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());

// 🟢 Servir les fichiers React buildés
app.use(express.static(path.join(__dirname, 'public')));

// 🟢 Rediriger toutes les routes vers index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur le port ${PORT}`);
});
