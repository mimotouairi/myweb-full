const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const bcrypt = require('bcryptjs');
const session = require('express-session');
const nodemailer = require('nodemailer');

dotenv.config({ path: path.join(__dirname, '../.env') });

const app = express();
app.use(express.json());
app.use(cors());

// Session config
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true
}));

app.use(passport.initialize());
app.use(passport.session());

const DB_PATH = path.join(__dirname, 'data/database.json');

// Initialize dummy DB
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}
if (!fs.existsSync(DB_PATH)) {
    const initialData = {
        profile: {
            name: "Flix Coder",
            title: "Full Stack Developer",
            bio: "Passionate about building high-performance web applications with modern technologies."
        },
        projects: [
            { id: 1, title: "Modern E-commerce", description: "A high-end shopping experience.", tech: ["React", "Express", "Tailwind"], status: "Completed" },
            { id: 2, title: "AI Dashboard", description: "Real-time data visualization.", tech: ["Next.js", "Python", "D3.js"], status: "In Progress" }
        ],
        users: []
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
}

// Passport Google Auth
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: "/auth/google/callback"
}, (accessToken, refreshToken, profile, done) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    if (!data.users) data.users = [];
    let user = data.users.find(u => u.googleId === profile.id);
    let isNew = false;
    if (!user) {
        isNew = true;
        user = {
            id: Date.now(),
            googleId: profile.id,
            name: profile.displayName,
            email: profile.emails[0].value,
            picture: profile.photos[0]?.value,
            createdAt: new Date().toISOString()
        };
        data.users.push(user);
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    } else {
        // Update picture if it changed
        user.picture = profile.photos[0]?.value;
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    }
    profile.isNewUser = isNew;
    profile.picture = profile.photos[0]?.value;
    return done(null, profile);
}));

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

// Routes
app.get('/api/projects', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    res.json(data.projects);
});

app.post('/api/projects', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    const newProject = {
        id: Date.now(),
        ...req.body
    };
    data.projects.push(newProject);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    res.json(newProject);
});

app.delete('/api/projects/:id', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    data.projects = data.projects.filter(p => p.id != req.params.id);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    res.json({ success: true });
});

app.get('/api/profile', (req, res) => {
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    res.json(data.profile);
});

app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    try {
        await transporter.sendMail({
            from: `"${name}" <${email}>`,
            to: process.env.EMAIL_USER,
            subject: "New Message from Portfolio",
            text: `From: ${name} (${email})\n\n${message}`
        });
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/api/register', async (req, res) => {
    const { name, email, password } = req.body;
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    if (data.users.find(u => u.email === email)) {
        return res.status(400).json({ success: false, message: "This email is already registered." });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now(), name, email, password: hashedPassword };
    data.users.push(newUser);
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
    const newToken = jwt.sign({ id: newUser.id, googleId: null, name: newUser.name }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token: newToken, user: { name: newUser.name, email: newUser.email } });
});

app.post('/api/login', async (req, res) => {
    const { email, password } = req.body;
    const data = JSON.parse(fs.readFileSync(DB_PATH));
    const user = data.users.find(u => u.email === email);
    if (!user) {
        return res.status(401).json({ success: false, message: "User not found. Please register first." });
    }
    if (!(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ success: false, message: "Incorrect password. Try again." });
    }
    const token = jwt.sign({ id: user.id, googleId: null, name: user.name }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token, user: { name: user.name, email: user.email, picture: user.picture } });
});

app.get('/auth/google', (req, res, next) => {
    const mode = req.query.mode || 'login';
    passport.authenticate('google', {
        scope: ['profile', 'email'],
        state: mode
    })(req, res, next);
});

app.get('/auth/google/callback', (req, res, next) => {
    passport.authenticate('google', (err, user, info) => {
        if (err || !user) {
            console.error("Auth Error:", err || "User not found");
            return res.redirect(`${process.env.FRONTEND_URL}/loginn?error=auth_failed`);
        }

        const mode = req.query.state || 'login';
        const data = JSON.parse(fs.readFileSync(DB_PATH));
        if (!data.users) data.users = [];
        const existingUser = data.users.find(u => u.googleId === user.id || u.email === user.emails[0].value);

        if (mode === 'register' && existingUser && !user.isNewUser) {
            return res.redirect(`${process.env.FRONTEND_URL}/regist?error=already_registered`);
        }

        const token = jwt.sign({ id: user.id, googleId: user.id, name: user.displayName }, process.env.JWT_SECRET, { expiresIn: '1h' });
        const name = encodeURIComponent(user.displayName);
        const email = encodeURIComponent(user.emails[0].value);
        const isNew = user.isNewUser ? 'true' : 'false';
        const picture = encodeURIComponent(user.picture || '');
        res.redirect(`${process.env.FRONTEND_URL}/login-success?token=${token}&name=${name}&email=${email}&isNew=${isNew}&picture=${picture}`);
    })(req, res, next);
});

app.put('/api/user/profile', async (req, res) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ success: false, message: "Unauthorized" });

    const token = authHeader.split(' ')[1];
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { name } = req.body;
        const data = JSON.parse(fs.readFileSync(DB_PATH));

        let user;
        if (decoded.googleId) {
            user = data.users.find(u => u.googleId === decoded.googleId);
        } else {
            user = data.users.find(u => u.id === decoded.id);
        }

        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        user.name = name;
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));

        // Generate new token with updated name
        const newToken = jwt.sign(
            { id: user.id, googleId: user.googleId, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({
            success: true,
            token: newToken,
            user: { name: user.name, email: user.email, picture: user.picture }
        });
    } catch (err) {
        res.status(401).json({ success: false, message: "Session expired. Please login again." });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
