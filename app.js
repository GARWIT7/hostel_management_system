
const express = require('express');
const postLogin = require('./controllers/postLogin.js');
const postRegistration = require('./controllers/postRegistration.js');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/login', postLogin);
app.post('/register', postRegistration);

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.get('/register', (req, res) => {
    res.render('register', { error: null });
});

app.listen(PORT, () => {
    console.log(`Server running on port' ${PORT}`);
});