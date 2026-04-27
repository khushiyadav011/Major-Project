import React, { createContext, useContext, useState, useEffect } from 'react';

const ItemsContext = createContext();

export const useItems = () => useContext(ItemsContext);

export const ItemsProvider = ({ children }) => {
    const [items, setItems] = useState([]);
    const [bookings, setBookings] = useState([]);

    // Load data from localStorage with safe parsing
    useEffect(() => {
        try {
            const storedItems = localStorage.getItem('rentloop_items');
            const storedBookings = localStorage.getItem('rentloop_bookings');

            if (storedItems) {
                setItems(JSON.parse(storedItems));
            } else {
                // Seed some initial data for demo purposes
                const seedItems = [
                    {
                        id: '1',
                        ownerId: 'owner1',
                        title: 'Sony A7III Camera Kit',
                        description: 'Full frame mirrorless camera with 24-70mm lens. Great for video and photography.',
                        price: 45,
                        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                        category: 'Cameras',
                        location: 'New York, NY'
                    },
                    {
                        id: '2',
                        ownerId: 'owner2',
                        title: 'DJI Mavic Air 2',
                        description: 'Compact drone with 4K camera. Includes 3 batteries and carrying case.',
                        price: 35,
                        image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                        category: 'Drones',
                        location: 'San Francisco, CA'
                    },
                    {
                        id: '3',
                        ownerId: 'owner1',
                        title: 'Bose Portable Speaker',
                        description: 'Waterproof bluetooth speaker with 360 sound. Perfect for parties.',
                        price: 15,
                        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
                        category: 'Audio',
                        location: 'New York, NY'
                    }
                ];
                setItems(seedItems);
                localStorage.setItem('rentloop_items', JSON.stringify(seedItems));
            }

            if (storedBookings) {
                setBookings(JSON.parse(storedBookings));
            }
        } catch (error) {
            console.error("Data integrity error in local storage", error);
            // Reset on error to prevent crash
            setItems([]);
            setBookings([]);
            localStorage.removeItem('rentloop_items');
            localStorage.removeItem('rentloop_bookings');
        }
    }, []);

    const addItem = (item) => {
        const newItem = {
            ...item,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
        };
        const updatedItems = [newItem, ...items];
        setItems(updatedItems);
        localStorage.setItem('rentloop_items', JSON.stringify(updatedItems));
        return newItem;
    };

    const addBooking = (booking) => {
        const newBooking = {
            ...booking,
            id: Date.now().toString(),
            status: 'confirmed',
            createdAt: new Date().toISOString(),
        };
        const updatedBookings = [...bookings, newBooking];
        setBookings(updatedBookings);
        localStorage.setItem('rentloop_bookings', JSON.stringify(updatedBookings));
        return newBooking;
    };

    return (
        <ItemsContext.Provider value={{ items, bookings, addItem, addBooking }}>
            {children}
        </ItemsContext.Provider>
    );
};
