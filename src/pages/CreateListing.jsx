import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemsContext';
import Input from '../components/Input';
import Button from '../components/Button';
import { Upload, DollarSign, MapPin } from 'lucide-react';

const CreateListing = () => {
    const { user } = useAuth();
    const { addItem } = useItems();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: 'Electronics',
        location: '',
        image: ''
    });

    const categories = ['Cameras', 'Drones', 'Audio', 'Tools', 'Sports', 'Other'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!user) return;

        addItem({
            ...formData,
            ownerId: user.id,
            ownerName: user.name,
            price: parseFloat(formData.price)
        });

        navigate('/dashboard');
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-3xl">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                <h1 className="text-2xl font-bold mb-6">List an Item</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <Input
                        label="Item Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g. Canon EOS R5 Camera Kit"
                        required
                    />

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                            placeholder="Describe your item..."
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Daily Rate</label>
                            <div className="relative">
                                <DollarSign className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    placeholder="0.00"
                                    min="0"
                                    required
                                />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <div className="relative">
                                <MapPin className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="text"
                                    name="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                                    placeholder="City, State"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <Input
                        label="Image URL"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="https://example.com/image.jpg"
                        required
                    />

                    <div className="pt-4 border-t border-gray-100 flex justify-end">
                        <Button type="submit" size="lg">Publish Listing</Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateListing;
