const fs = require('fs');
const bcrypt = require('bcrypt');

function postLogin(req, res) {

    const { useremail, userpassword } = req.body;

    if (typeof useremail !== 'string' ||
        typeof userpassword !== 'string') {
        return res.send("Invalid credentials");
    }

    const users = fs.readFileSync('./database/users.json', 'utf-8');
    const userarray = JSON.parse(users);

    const user = userarray.find(
        usr => usr.email === useremail.trim().toLowerCase()
    );

    if (!user) {
        return res.send("Invalid email or password");
    }

    const isPasswordCorrect = bcrypt.compareSync(
        userpassword,
        user.password
    );

    if (!isPasswordCorrect) {
        return res.send("Invalid email or password");
    }

    return res.render('home',{
        message: "Login successfully",
        name: user.name,
        role: user.role
    });
}

module.exports = postLogin;