
-- ========================================
-- Organization Table
-- ========================================
CREATE TABLE organization (
    organization_id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    logo_filename VARCHAR(255) NOT NULL
);


-- ========================================
-- Insert Sample Organizations
-- ========================================
INSERT INTO organization (name, description, contact_email, logo_filename)
VALUES
(
    'BrightFuture Builders',
    'A nonprofit focused on improving community infrastructure through sustainable construction projects.',
    'info@brightfuturebuilders.org',
    'brightfuture-logo.png'
),
(
    'GreenHarvest Growers',
    'An urban farming collective promoting food sustainability and education in local neighborhoods.',
    'contact@greenharvest.org',
    'greenharvest-logo.png'
),
(
    'UnityServe Volunteers',
    'A volunteer coordination group supporting local charities and service initiatives.',
    'hello@unityserve.org',
    'unityserve-logo.png'
);


-- ========================================
-- Category Table
-- ========================================
CREATE TABLE category (
    category_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);


-- ========================================
-- Insert Service Project Categories
-- ========================================
INSERT INTO category (name)
VALUES
    ('Environmental'),
    ('Educational'),
    ('Community Service'),
    ('Health and Wellness');


-- ========================================
-- Project Table
-- ========================================
CREATE TABLE project (
    project_id SERIAL PRIMARY KEY,
    title VARCHAR(150) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    location VARCHAR(255) NOT NULL,
    organization_id INTEGER NOT NULL,
    FOREIGN KEY (organization_id)
        REFERENCES organization(organization_id)
);


-- ========================================
-- Insert Sample Service Projects
-- ========================================
INSERT INTO project (
    title,
    description,
    date,
    location,
    organization_id
)
SELECT
    project_data.title,
    project_data.description,
    CURRENT_DATE + project_data.days_from_today,
    project_data.location,
    organization.organization_id
FROM (
    VALUES
        (
            'Community Clean-Up and Tree Planting',
            'Organizing neighborhood clean-ups and planting trees to improve the environment.',
            8,
            'BrightFuture Community Park',
            'BrightFuture Builders'
        ),
        (
            'After-School Tutoring Program',
            'Providing educational support and tutoring opportunities for children in local communities.',
            15,
            'GreenHarvest Learning Centre',
            'GreenHarvest Growers'
        ),
        (
            'Community Health and Wellness Outreach',
            'Organizing health awareness campaigns and wellness activities for community members.',
            22,
            'UnityServe Community Health Centre',
            'UnityServe Volunteers'
        ),
        (
            'Community Food Garden Expansion',
            'Expanding community gardens and teaching residents sustainable food-growing practices.',
            29,
            'GreenHarvest Community Garden',
            'GreenHarvest Growers'
        ),
        (
            'Volunteer Skills and Community Learning Day',
            'Providing practical skills training and educational workshops for community volunteers.',
            36,
            'UnityServe Training Centre',
            'UnityServe Volunteers'
        )
) AS project_data(
    title,
    description,
    days_from_today,
    location,
    organization_name
)
INNER JOIN organization
    ON organization.name = project_data.organization_name;


-- ========================================
-- Project Category Relationship Table
-- ========================================
CREATE TABLE project_category (
    project_id INTEGER NOT NULL,
    category_id INTEGER NOT NULL,

    PRIMARY KEY (project_id, category_id),

    FOREIGN KEY (project_id)
        REFERENCES project(project_id),

    FOREIGN KEY (category_id)
        REFERENCES category(category_id)
);


-- ========================================
-- Associate Projects with Categories
-- ========================================
INSERT INTO project_category (project_id, category_id)
SELECT
    project.project_id,
    category.category_id
FROM (
    VALUES
        (
            'Community Clean-Up and Tree Planting',
            'Environmental'
        ),
        (
            'Community Clean-Up and Tree Planting',
            'Community Service'
        ),
        (
            'After-School Tutoring Program',
            'Educational'
        ),
        (
            'After-School Tutoring Program',
            'Community Service'
        ),
        (
            'Community Health and Wellness Outreach',
            'Health and Wellness'
        ),
        (
            'Community Health and Wellness Outreach',
            'Community Service'
        ),
        (
            'Community Food Garden Expansion',
            'Environmental'
        ),
        (
            'Community Food Garden Expansion',
            'Community Service'
        ),
        (
            'Volunteer Skills and Community Learning Day',
            'Educational'
        ),
        (
            'Volunteer Skills and Community Learning Day',
            'Community Service'
        )
) AS project_categories(project_title, category_name)
INNER JOIN project
    ON project.title = project_categories.project_title
INNER JOIN category
    ON category.name = project_categories.category_name;


-- ========================================
-- Roles Table
-- ========================================
CREATE TABLE roles (
    role_id SERIAL PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    role_description TEXT
);

INSERT INTO roles (role_name, role_description) VALUES 
    ('user', 'Standard user with basic access'),
    ('admin', 'Administrator with full system access');

-- Verify the data was inserted
SELECT * FROM roles;


-- ========================================
-- Users Table
-- ========================================
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role_id INTEGER REFERENCES roles(role_id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- ========================================
-- Volunteers Relationship Table
-- ========================================
CREATE TABLE IF NOT EXISTS volunteers (
    user_id INTEGER NOT NULL,
    project_id INTEGER NOT NULL,

    PRIMARY KEY (user_id, project_id),

    FOREIGN KEY (user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE,

    FOREIGN KEY (project_id)
        REFERENCES project(project_id)
        ON DELETE CASCADE
);