// User Management
export const getUsers = () => {
    return JSON.parse(localStorage.getItem('users') || '[]');
};

export const addUser = (user) => {
    const users = getUsers();
    const newUser = { ...user, id: Date.now() };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return newUser;
};

export const registerUser = (user) => {
    const users = getUsers();
    const existingUser = users.find(u => u.email === user.email);

    if (existingUser) {
        return { success: false, message: 'User already exists' };
    }

    const newUser = addUser(user);
    return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        setCurrentUser(user);
        return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials' };
};

export const setCurrentUser = (user) => {
    localStorage.setItem('currentUser', JSON.stringify(user));
};

export const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem('currentUser'));
};

export const logoutUser = () => {
    localStorage.removeItem('currentUser');
};

// Booking Management
export const getBookings = () => {
    return JSON.parse(localStorage.getItem('bookings') || '[]');
};

export const saveBooking = (booking) => {
    const bookings = getBookings();
    const newBooking = { ...booking, id: Date.now(), timestamp: new Date().toISOString() };
    bookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    return newBooking;
};

export const getUserBookings = (userId) => {
    const bookings = getBookings();
    return bookings.filter(b => b.userId === userId);
};
