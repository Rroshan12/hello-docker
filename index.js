require('dotenv').config();
const express = require('express');
const homeController = require('./controllers/homeController');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Routes
app.get('/', homeController.index);

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
