import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12 mt-auto">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold text-dark mb-4">RentLoop</h3>
                        <p className="text-gray-500 text-sm">The peer-to-peer rental marketplace for everyone.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-dark mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link to="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link to="/careers" className="hover:text-primary">Careers</Link></li>
                            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-dark mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><Link to="/help" className="hover:text-primary">Help Center</Link></li>
                            <li><Link to="/safety" className="hover:text-primary">Safety</Link></li>
                            <li><Link to="/terms" className="hover:text-primary">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold text-dark mb-4">Social</h4>
                        <ul className="space-y-2 text-sm text-gray-500">
                            <li><a href="#" className="hover:text-primary">Twitter</a></li>
                            <li><a href="#" className="hover:text-primary">Instagram</a></li>
                            <li><a href="#" className="hover:text-primary">Facebook</a></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
                    © {new Date().getFullYear()} RentLoop Inc. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
