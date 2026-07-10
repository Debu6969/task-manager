import express from 'express';
import session from 'express-session';
import ejsMate from 'ejs-mate';
import bcrypt from 'bcrypt';

const app = express();
const PORT = 3000;

// EJS setup
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', './views');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'your-secure-secret', // In production, use process.env.SESSION_SECRET
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));
app.use(express.static('./public'));

const users = []; // [{ username: string, password: string (hashed) }]
const tasks = []; // [{ id: number, title: string, desc: string, due: string, completed: boolean, user: string }]
let nextTaskId = 1;

// Authentication middleware
function isAuthenticated(req, res, next) {
    if (req.session.user) {
    return next();
    }
    req.session.error = 'Please log in to access this page.';
    res.redirect('/login');
}

app.use((req, res, next) => {
    res.locals.error = req.session.error;
    res.locals.success = req.session.success;
    res.locals.user = req.session.user;
    delete req.session.error;
    delete req.session.success;
    next();
});

// Routes

// Home page
app.get('/', (req, res) => {
    res.render('home', { user: req.session.user ,titlePage: 'Home'});
});

// Register
app.get('/register', (req, res) => {
    res.render('register', {titlePage: 'Register'});
});

app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
    req.session.error = 'Username and password are required.';
    return res.redirect('/register');
    }
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
    req.session.error = 'Username already exists.';
    return res.redirect('/register');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    users.push({ username, password: hashedPassword });
    req.session.success = 'Registration successful! Please log in.';
    res.redirect('/login');
});

// Login
app.get('/login', (req, res) => {
    res.render('login', {titlePage: 'Login'});
});

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const user = users.find(u => u.username === username);
    if (!user || !(await bcrypt.compare(password, user.password))) {
    req.session.error = 'Invalid username or password.';
    return res.redirect('/login');
    }
    req.session.user = username;
    req.session.success = 'Logged in successfully!';
    res.redirect('/dashboard');
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy(err => {
    if (err) {
    return res.redirect('/dashboard');
    }
    res.redirect('/');
    });
});

// Dashboard (protected)
app.get('/dashboard', isAuthenticated, (req, res) => {
    const userTasks = tasks.filter(t => t.user === req.session.user);
    const pending = userTasks.filter(t => !t.completed);
    const completed = userTasks.filter(t => t.completed);
    res.render('dashboard', { user: req.session.user, pending, completed ,titlePage: 'Dashboard'});
});

// Create task (protected)
app.post('/tasks', isAuthenticated, (req, res) => {
    const { title, desc, due } = req.body;
    if (!title) {
    req.session.error = 'Task title is required.';
    return res.redirect('/dashboard');
    }
    tasks.push({
    id: nextTaskId++,
    title,
    desc: desc || '',
    due: due || '',
    completed: false,
    user: req.session.user
    });
    req.session.success = 'Task added successfully!';
    res.redirect('/dashboard');
});

// Toggle complete (protected)
app.post('/tasks/:id/toggle', isAuthenticated, (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id) && t.user === req.session.user);
    if (!task) {
    req.session.error = 'Task not found.';
    return res.redirect('/dashboard');
    }
    task.completed = !task.completed;
    req.session.success = 'Task status updated!';
    res.redirect('/dashboard');
});

// Edit task (protected)
app.get('/tasks/:id/edit', isAuthenticated, (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id) && t.user === req.session.user);
    if (!task) {
    req.session.error = 'Task not found.';
    return res.redirect('/dashboard');
    }
    res.render('edit', { task, titlePage: 'Edit Task' });
});

// Update task (protected)
app.post('/tasks/:id', isAuthenticated, (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id) && t.user === req.session.user);
    if (!task) {
    req.session.error = 'Task not found.';
    return res.redirect('/dashboard');
    }
    const { title, desc, due } = req.body;
    task.title = title || task.title;
    task.desc = desc || task.desc;
    task.due = due || task.due;
    req.session.success = 'Task updated successfully!';
    res.redirect('/dashboard');
});

// Delete task (protected)
app.post('/tasks/:id/delete', isAuthenticated, (req, res) => {
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id) && t.user === req.session.user);
    if (index === -1) {
    req.session.error = 'Task not found.';
    return res.redirect('/dashboard');
    }
    tasks.splice(index, 1);
    req.session.success = 'Task deleted successfully!';
    res.redirect('/dashboard');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});