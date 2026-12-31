

require('dotenv').config();

const express = require('express');
const cookieParser = require('cookie-parser');
const postLogin = require('./controllers/postLogin.js');
const postRegistration = require('./controllers/postRegistration.js');

const app = express();
const PORT = process.env.PORT || 3000;


app.set('view engine', 'ejs');


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.get('/', (req, res) => {
    res.redirect('/login');
});

app.get('/login', (req, res) => {
    res.render('login', { error: null });
});

app.get('/register', (req, res) => {
    res.render('register', { error: null });
});


app.post('/login', postLogin);
app.post('/register', postRegistration);


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});