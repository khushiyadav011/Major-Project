import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import { MapPin, User, Calendar, ShieldCheck } from 'lucide-react';
import { differenceInDays, parseISO } from 'date-fns';

const ItemDetail = () => {
    const { id } = useParams();
    const { items, addBooking } = useItems();
    const { user } = useAuth();
    const navigate = useNavigate();

    const item = items.find(i => i.id === id);

    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [loading, setLoading] = useState(false);

    if (!item) return <div className="p-10 text-center">Item not found</div>;

    const calculateTotal = () => {
        if (!startDate || !endDate) return 0;
        const start = new Date(startDate);
        const end = new Date(endDate);
        const days = differenceInDays(end, start);
        return days > 0 ? days * item.price : 0;
    };

    const total = calculateTotal();
    const days = startDate && endDate ? differenceInDays(new Date(endDate), new Date(startDate)) : 0;

    const handleBooking = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setLoading(true);
        // Simulate API
        await new Promise(resolve => setTimeout(resolve, 1000));

        addBooking({
            itemId: item.id,
            itemName: item.title,
            renterId: user.id,
            startDate,
            endDate,
            totalPrice: total,
            ownerId: item.ownerId
        });

        setLoading(false);
        navigate('/dashboard');
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="aspect-video rounded-2xl overflow-hidden bg-gray-100 relative">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>

                    <div>
                        <div className="flex justify-between items-start">
                            <div>
                                <h1 className="text-3xl font-bold text-dark mb-2">{item.title}</h1>
                                <div className="flex items-center gap-2 text-gray-500">
                                    <MapPin className="w-4 h-4" /> {item.location}
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-primary">${item.price}</div>
                                <div className="text-sm text-gray-400">per day</div>
                            </div>
                        </div>

                        <hr className="my-6 border-gray-100" />

                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                                <User className="w-6 h-6 text-gray-500" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Listed by</p>
                                <p className="font-semibold text-dark">{item.ownerName || 'Verified Owner'}</p>
                            </div>
                        </div>

                        <h3 className="text-xl font-bold mb-4">Description</h3>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                    </div>
                </div>

                {/* Booking Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                        <div className="flex justify-between items-end mb-6">
                            <h3 className="text-xl font-bold text-dark">Book this item</h3>
                            <span className="text-sm text-gray-400">Free cancellation</span>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div>
                                <label className="block text-xs font-semibold uppercase text-gray-500 mb-1">Dates</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="date"
                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                        value={startDate}
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                    <input
                                        type="date"
                                        className="w-full p-2 border border-gray-200 rounded-lg text-sm"
                                        value={endDate}
                                        min={startDate}
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {days > 0 && (
                            <div className="bg-gray-50 p-4 rounded-lg mb-6 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">${item.price} x {days} days</span>
                                    <span className="font-medium">${total}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-600">Service Fee</span>
                                    <span className="font-medium">$5</span>
                                </div>
                                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-dark">
                                    <span>Total</span>
                                    <span>${total + 5}</span>
                                </div>
                            </div>
                        )}

                        <Button
                            className="w-full h-12 text-lg"
                            onClick={handleBooking}
                            disabled={days <= 0 || loading}
                        >
                            {loading ? 'Processing...' : (days > 0 ? 'Request to Book' : 'Select Dates')}
                        </Button>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-400">
                            <ShieldCheck className="w-4 h-4" /> Secure Payment & Insurance included
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;
