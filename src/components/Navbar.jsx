import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Menu, User, LogOut, PlusCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from './Button';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">R</span>
                    </div>
                    <span className="text-xl font-bold text-dark hidden sm:block">RentLoop</span>
                </Link>

                {/* Search Bar - Hidden on mobile, shown on md+ */}
                <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
                    <input
                        type="text"
                        placeholder="Search for cameras, drones, tools..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                    <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <button className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary text-white p-1.5 rounded-full hover:bg-opacity-90">
                        <Search className="w-4 h-4" />
                    </button>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <Link to="/create-listing">
                                <Button variant="ghost" size="sm" className="hidden sm:flex gap-2">
                                    <PlusCircle className="w-4 h-4" />
                                    List Item
                                </Button>
                            </Link>
                            <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
                                <Link to="/dashboard" className="flex items-center gap-2 text-sm font-medium hover:text-primary">
                                    <img src={user.avatar} alt="Avatar" className="w-8 h-8 rounded-full border border-gray-200" />
                                    <span className="hidden lg:block">{user.name}</span>
                                </Link>
                                <button onClick={logout} className="text-gray-400 hover:text-red-500">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-dark">Log in</Link>
                            <Link to="/signup">
                                <Button variant="primary" size="sm">Sign up</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
