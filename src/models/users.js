
import db from './db.js';
import bcrypt from 'bcrypt';

const createUser = async (name, email, passwordHash) => {
    const default_role = 'user';

    const query = `
        INSERT INTO users (name, email, password_hash, role_id)
        VALUES ($1, $2, $3, (SELECT role_id FROM roles WHERE role_name = $4))
        RETURNING user_id
    `;

    const queryParams = [name, email, passwordHash, default_role];

    const result = await db.query(query, queryParams);

    if (result.rows.length === 0) {
        throw new Error('Failed to create user');
    }

    if (process.env.ENABLE_SQL_LOGGING === 'true') {
        console.log('Created new user with ID:', result.rows[0].user_id);
    }

    return result.rows[0].user_id;
};

const findUserByEmail = async (email) => {
    const query = `
        SELECT user_id, name, email, password_hash, role_id
        FROM users
        WHERE email = $1
    `;

    const queryParams = [email];

    const result = await db.query(query, queryParams);

    if (result.rows.length === 0) {
        return null; // User not found
    }

    return result.rows[0];
};

const verifyPassword = async (password, passwordHash) => {
    return bcrypt.compare(password, passwordHash);
};

// Authenticate a user using their email and password
const authenticateUser = async (email, password) => {
    // Find the user by email
    const user = await findUserByEmail(email);

    // Return null if the user does not exist
    if (!user) {
        return null;
    }

    // Verify the supplied password against the stored hash
    const passwordIsValid = await verifyPassword(
        password,
        user.password_hash
    );

    // Return null if the password is incorrect
    if (!passwordIsValid) {
        return null;
    }

    // Remove password_hash before returning the user object
    const { password_hash, ...userWithoutPassword } = user;

    return userWithoutPassword;
};

export {
    createUser,
    findUserByEmail,
    verifyPassword,
    authenticateUser
};
