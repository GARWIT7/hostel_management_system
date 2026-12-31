const fs = require('fs');
const bcrypt = require('bcrypt');

function postRegistration(req, res) {

    const { username, useremail, userpassword, role,
             } = req.body;

    const roles = ['student', 'rector', 'hostel', 'super_admin'];

    if (!roles.includes(role)) {
        return res.send("Invalid role");
    }

    if (![username, useremail, userpassword].every(
        v => typeof v === 'string' && v.trim()
    )) {
        return res.send("Fill all fields");
    }

    

    const users = fs.readFileSync('./database/users.json', 'utf-8');
    const userarray = JSON.parse(users);

    const email = useremail.trim().toLowerCase();

    const user = userarray.find(
        usr => usr.email === email
    );

    if (user) {
        return res.send("User already registered");
    }

    if (userpassword.length < 8 ||
        Buffer.byteLength(userpassword, 'utf8') > 72) {
        return res.send("Invalid password length");
    }

    const hash = bcrypt.hashSync(userpassword, 12);

    userarray.push({
        id: Math.max(0, ...userarray.map(u => u.id)) + 1,
        name: username.trim(),
        email: email,
        password: hash,
        role: role
    });

    fs.writeFileSync(
        './database/users.json',
        JSON.stringify(userarray, null, 2)
    );

    return res.redirect('/login');
}

module.exports = postRegistration;