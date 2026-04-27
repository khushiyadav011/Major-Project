import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemsContext';
import { PlusCircle, Package, Calendar } from 'lucide-react';
import Button from '../components/Button';

const Dashboard = () => {
    const { user } = useAuth();
    const { items, bookings } = useItems();

    if (!user) {
        return (
            <div className="p-10 text-center">
                <h2 className="text-2xl font-bold mb-4">Please log in to view your dashboard</h2>
                <Link to="/login"><Button>Log In</Button></Link>
            </div>
        );
    }

    const myItems = items.filter(item => item.ownerId === user.id);
    const myBookings = bookings.filter(booking => booking.renterId === user.id);
    // In a real app, we'd also filter booking requests for my items

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-dark">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, {user.name}!</p>
                </div>
                <Link to="/create-listing">
                    <Button className="flex gap-2">
                        <PlusCircle className="w-4 h-4" />
                        List New Item
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* My Listings Section */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                        <Package className="w-5 h-5 text-primary" />
                        <h2 className="text-xl font-bold">My Listings</h2>
                    </div>

                    {myItems.length === 0 ? (
                        <div className="text-center py-10 bg-gray-50 rounded-lg">
                            <p className="text-gray-500 mb-4">You haven't listed any items yet.</p>
                            <Link to="/create-listing">
                                <Button variant="outline" size="sm">Create First Listing</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {myItems.map(item => (
                                <div key={item.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-xl hover:border-primary/30 transition-colors">
                                    <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-dark">{item.title}</h3>
                                        <p className="text-sm text-gray-500">${item.price}/day</p>
                                    </div>
                                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">Active</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* My Rentals Section */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-2 mb-6">
                        <Calendar className="w-5 h-5 text-secondary" />
                        <h2 className="text-xl font-bold">My Rentals</h2>
                    </div>

                    {myBookings.length === 0 ? (
                        <div className="text-center py-10 bg-gray-50 rounded-lg">
                            <p className="text-gray-500 mb-4">You have no upcoming trips.</p>
                            <Link to="/">
                                <Button variant="outline" size="sm">Explore Items</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {myBookings.map(booking => (
                                <div key={booking.id} className="flex items-center gap-4 p-3 border border-gray-100 rounded-xl">
                                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary font-bold">
                                        {new Date(booking.startDate).getDate()}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-dark">{booking.itemName}</h3>
                                        <p className="text-sm text-gray-500">
                                            {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full capitalize">{booking.status}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
