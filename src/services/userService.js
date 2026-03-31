// A hardcoded array of users for the lab environment.

const users = [
    { id: 1, username: 'admin', password: 'password123' },
    { id: 2, username: 'testuser', password: 'mypassword' }
];

export const authenticateUser = (username, password) => {
    return users.find((user) => user.username === username && user.password === password);
};
