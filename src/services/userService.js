// A hardcoded array of users for the lab environment.

const users = [
    { id: 1, username: 'Chanaka', password: 'password1234' },
    { id: 2, username: 'testuser', password: 'mypasswordtset' }
];

export const authenticateUser = (username, password) => {
    return users.find((user) => user.username === username && user.password === password);
};
