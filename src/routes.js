
import express from 'express';

// Import home controller
import { showHomePage } from './controllers/index.js';

// Import organization controllers
import {
    showOrganizationsPage,
    showOrganizationDetailsPage,
    showNewOrganizationForm,
    processNewOrganizationForm,
    organizationValidation,
    showEditOrganizationForm,
    processEditOrganizationForm
} from './controllers/organizations.js';

// Import user controllers
import {
    showUserRegistrationForm,
    processUserRegistrationForm,
    showLoginForm,
    processLoginForm,
    processLogout,
    requireLogin,
    requireRole,
    showDashboard,
    showUsersPage
} from './controllers/users.js';

// Import project controllers
import {
    showProjectsPage,
    showProjectDetailsPage,
    showNewProjectForm,
    processNewProjectForm,
    projectValidation,
    processVolunteerRegistration,
    processUnregisterVolunteer
} from './controllers/projects.js';

// Import category controllers
import {
    showCategoriesPage,
    showCategoryDetailsPage,
    showNewCategoryForm,
    processNewCategoryForm,
    showEditCategoryForm,
    processEditCategoryForm,
    categoryValidation,
    showAssignCategoriesForm,
    processAssignCategoriesForm
} from './controllers/categories.js';

// Import error controller
import { testErrorPage } from './controllers/errors.js';

// Create router
const router = express.Router();

// Home page
router.get('/', showHomePage);

// Dashboard route (requires login)
router.get('/dashboard', requireLogin, showDashboard);

// Users page (requires admin role)
router.get('/users', requireLogin, requireRole('admin'), showUsersPage);

// Public organization routes
router.get('/organizations', showOrganizationsPage);
router.get('/organization/:id', showOrganizationDetailsPage);

// Public project routes
router.get('/projects', showProjectsPage);
router.get('/project/:id', showProjectDetailsPage);

// Volunteer routes (require login)
router.post('/volunteer/:id', requireLogin, processVolunteerRegistration);
router.post('/unregister/:id', requireLogin, processUnregisterVolunteer);

// Public category routes
router.get('/categories', showCategoriesPage);
router.get('/category/:id', showCategoryDetailsPage);

// Create organization (requires admin role)
router.get(
    '/new-organization',
    requireLogin,
    requireRole('admin'),
    showNewOrganizationForm
);

router.post(
    '/new-organization',
    requireLogin,
    requireRole('admin'),
    organizationValidation,
    processNewOrganizationForm
);

// Edit organization (requires admin role)
router.get(
    '/edit-organization/:id',
    requireLogin,
    requireRole('admin'),
    showEditOrganizationForm
);

router.post(
    '/edit-organization/:id',
    requireLogin,
    requireRole('admin'),
    organizationValidation,
    processEditOrganizationForm
);

// Create project (requires admin role)
router.get(
    '/new-project',
    requireLogin,
    requireRole('admin'),
    showNewProjectForm
);

router.post(
    '/new-project',
    requireLogin,
    requireRole('admin'),
    projectValidation,
    processNewProjectForm
);

// Create category (requires admin role)
router.get(
    '/new-category',
    requireLogin,
    requireRole('admin'),
    showNewCategoryForm
);

router.post(
    '/new-category',
    requireLogin,
    requireRole('admin'),
    categoryValidation,
    processNewCategoryForm
);

// Edit category (requires admin role)
router.get(
    '/edit-category/:id',
    requireLogin,
    requireRole('admin'),
    showEditCategoryForm
);

router.post(
    '/edit-category/:id',
    requireLogin,
    requireRole('admin'),
    categoryValidation,
    processEditCategoryForm
);

// Assign categories to a project (requires admin role)
router.get(
    '/assign-categories/:projectId',
    requireLogin,
    requireRole('admin'),
    showAssignCategoriesForm
);

router.post(
    '/assign-categories/:projectId',
    requireLogin,
    requireRole('admin'),
    processAssignCategoriesForm
);

// Error-handling test route
router.get('/test-error', testErrorPage);

// User registration routes
router.get('/register', showUserRegistrationForm);
router.post('/register', processUserRegistrationForm);

// User login routes
router.get('/login', showLoginForm);
router.post('/login', processLoginForm);

// Logout route
router.get('/logout', processLogout);

export default router;
