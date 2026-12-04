
import router from './src/routes.js';
import { fileURLToPath } from 'url';
import path from 'path';
import express from 'express';
import { testConnection } from './src/models/db.js';
import session from 'express-session';
import flash from './src/middleware/flash.js';

// Define the application environment
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || 'production';

// Define the port number
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SESSION_SECRET = process.env.SESSION_SECRET;

const app = express();

/**
 * Configure Express middleware
 */

// Allow Express to process POST data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set up session management
app.use(session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 60 * 60 * 1000
    }
}));

// Use flash message middleware
app.use(flash);

// Make flash messages available to EJS templates
app.use((req, res, next) => {
    res.locals.messages = req.flash('error');
    res.locals.success = req.flash('success');
    next();
});

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Set views directory
app.set('views', path.join(__dirname, 'src/views'));

// Middleware to log incoming requests
app.use((req, res, next) => {
    if (NODE_ENV === 'development') {
        console.log(`${req.method} ${req.url}`);
    }
    next();
});


// Make login status, admin status, environment and current path available to templates
app.use((req, res, next) => {
    res.locals.isLoggedIn = false;
    res.locals.isAdmin = false;

    if (req.session && req.session.user) {
        res.locals.isLoggedIn = true;
        res.locals.isAdmin = req.session.user.role_name === 'admin';
    }

    res.locals.NODE_ENV = NODE_ENV;
    res.locals.currentPath = req.path;

    next();
});


/**
 * Routes
 */
app.use(router);

// Catch-all route for 404 errors
app.use((req, res, next) => {
    const err = new Error('Page Not Found');
    err.status = 404;
    next(err);
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('Error occurred:', err.message);
    console.error('Stack trace:', err.stack);

    const status = err.status || 500;
    const template = status === 404 ? '404' : '500';

    const context = {
        title: status === 404 ? 'Page Not Found' : 'Server Error',
        error: err.message,
        stack: err.stack
    };

    res.status(status).render(`errors/${template}`, context);
});

// Start server
app.listen(PORT, async () => {
    try {
        await testConnection();

        console.log(`Server is running at http://127.0.0.1:${PORT}`);
        console.log(`Environment: ${NODE_ENV}`);

    } catch (error) {
        console.error('Error connecting to the database:', error);
    }
});