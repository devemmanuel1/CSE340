
import db from './db.js';

// Register a user for a project
const addVolunteer = async (userId, projectId) => {
    const query = `
        INSERT INTO volunteers (user_id, project_id)
        VALUES ($1, $2)
        RETURNING user_id;
    `;

    const queryParams = [userId, projectId];

    const result = await db.query(query, queryParams);

    return result.rows.length > 0;
};


// Unregister a user from a project
const removeVolunteer = async (userId, projectId) => {
    const query = `
        DELETE FROM volunteers
        WHERE user_id = $1
        AND project_id = $2
        RETURNING user_id;
    `;

    const queryParams = [userId, projectId];

    const result = await db.query(query, queryParams);

    return result.rows.length > 0;
};


// Get all projects a user has volunteered for
const getVolunteerProjects = async (userId) => {
    const query = `
        SELECT
            project.project_id,
            project.title,
            project.description,
            project.date,
            project.location,
            project.organization_id,
            organization.name AS organization_name
        FROM volunteers
        INNER JOIN project
            ON volunteers.project_id = project.project_id
        INNER JOIN organization
            ON project.organization_id = organization.organization_id
        WHERE volunteers.user_id = $1
        ORDER BY project.date ASC;
    `;

    const queryParams = [userId];

    const result = await db.query(query, queryParams);

    return result.rows;
};


// Check whether a user has volunteered for a project
const isUserVolunteering = async (userId, projectId) => {
    const query = `
        SELECT user_id
        FROM volunteers
        WHERE user_id = $1
        AND project_id = $2;
    `;

    const queryParams = [userId, projectId];

    const result = await db.query(query, queryParams);

    return result.rows.length > 0;
};


// Export volunteer model functions
export {
    addVolunteer,
    removeVolunteer,
    getVolunteerProjects,
    isUserVolunteering
};
