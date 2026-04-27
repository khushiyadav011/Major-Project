import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useItems } from '../context/ItemsContext';
import { Filter, Star } from 'lucide-react';

const Home = () => {
    const { items } = useItems();
    const [filter, setFilter] = useState('All');

    const categories = ['All', 'Cameras', 'Drones', 'Audio', 'Tools', 'Sports'];

    const filteredItems = filter === 'All'
        ? items
        : items.filter(item => item.category === filter);

    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="bg-white border-b border-gray-100 py-16 md:py-24">
                <div className="container mx-auto px-4 text-center max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-dark mb-6 tracking-tight">
                        Rent the gear you need, <br />
                        <span className="text-primary">earn from what you own.</span>
                    </h1>
                    <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto">
                        Join the largest peer-to-peer rental community. Safe, insured, and closer than you think.
                    </p>
                    {/* Big Search Bar on Hero */}
                    <div className="max-w-xl mx-auto relative shadow-lg rounded-full">
                        <input
                            type="text"
                            placeholder="Try searching for 'Projector' or 'Kayak'"
                            className="w-full px-8 py-4 rounded-full border border-gray-200 focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:bg-gray-100 text-lg"
                        />
                        <button className="absolute right-2 top-1.5 bottom-1.5 bg-primary text-white px-8 rounded-full font-bold hover:bg-opacity-90 transition-all">
                            Search
                        </button>
                    </div>
                </div>
            </section>

            {/* Main Feed */}
            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4">
                    <div className="flex gap-2">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${filter === cat
                                        ? 'bg-dark text-white'
                                        : 'bg-white border border-gray-200 text-gray-600 hover:border-dark'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <button className="flex items-center gap-2 text-sm font-medium text-gray-600 border border-gray-200 px-4 py-2 rounded-full hover:bg-gray-50 ml-4">
                        <Filter className="w-4 h-4" /> Filters
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredItems.map(item => (
                        <Link key={item.id} to={`/item/${item.id}`} className="block group">
                            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col">
                                <div className="aspect-[4/3] relative overflow-hidden bg-gray-100">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold shadow-sm">
                                        <Star className="w-3 h-3 text-yellow-400 fill-current" /> 4.9
                                    </div>
                                </div>
                                <div className="p-4 flex flex-col flex-1">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-bold text-dark line-clamp-1">{item.title}</h3>
                                    </div>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">{item.description}</p>
                                    <div className="mt-auto flex items-center justify-between">
                                        <div className="text-primary font-bold">
                                            ${item.price}<span className="text-gray-400 text-sm font-normal">/day</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Home;
