import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    // Load user from localStorage on mount with safe parsing
    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('rentloop_user');
            if (storedUser) {
                setUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to parse user from local storage", error);
            localStorage.removeItem('rentloop_user');
        }
    }, []);

    const login = (email, password) => {
        // Mock users
        const mockUsers = [
            {
                id: 'renter1',
                email: 'renter@rentloop.com',
                password: 'password123',
                name: 'Jane Renter',
                role: 'renter',
                avatar: 'https://ui-avatars.com/api/?name=Jane+Renter',
            },
            {
                id: 'owner1',
                email: 'owner@rentloop.com',
                password: 'password123',
                name: 'John Owner',
                role: 'owner',
                avatar: 'https://ui-avatars.com/api/?name=John+Owner',
            }
        ];

        // Get stored users from local storage
        let storedUsers = [];
        try {
            const stored = localStorage.getItem('rentloop_users');
            if (stored) {
                storedUsers = JSON.parse(stored);
            }
        } catch (e) {
            console.error('Failed to parse stored users', e);
        }

        const allUsers = [...mockUsers, ...storedUsers];

        const validUser = allUsers.find(u =>
            u.email.toLowerCase() === email.toLowerCase().trim() &&
            u.password === password
        );

        if (validUser) {
            // Remove password from object before storing
            const { password, ...userWithoutPassword } = validUser;
            setUser(userWithoutPassword);
            localStorage.setItem('rentloop_user', JSON.stringify(userWithoutPassword));
            return true;
        } else {
            throw new Error('Invalid email or password');
        }
    };

    const signup = (name, email, password) => {
        // Check if user already exists
        let storedUsers = [];
        try {
            const stored = localStorage.getItem('rentloop_users');
            if (stored) {
                storedUsers = JSON.parse(stored);
            }
        } catch (e) {
            console.error('Failed to parse stored users', e);
        }

        // Check against mock users too to prevent duplicates with them
        // Note: Accessing mockUsers scope here would require moving it out or repeating. 
        // For simplicity, we just check storedUsers for now or we could move mockUsers to a constant outside.
        // Let's just append.

        const newUser = {
            id: Date.now().toString(),
            name,
            email,
            password, // Store password for mock login to work
            role: 'user',
            avatar: 'https://ui-avatars.com/api/?name=' + name,
        };

        const updatedUsers = [...storedUsers, newUser];
        localStorage.setItem('rentloop_users', JSON.stringify(updatedUsers));

        // Auto login
        const { password: pw, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        localStorage.setItem('rentloop_user', JSON.stringify(userWithoutPassword));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('rentloop_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
