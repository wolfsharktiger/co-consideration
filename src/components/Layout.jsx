import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children, className = '' }) => {
    return (
        <div className={`min-h-screen bg-white font-sans text-stone-900 ${className}`}>
            <main className="max-w-4xl mx-auto px-6 py-12 relative min-h-screen flex flex-col">
                {children}
            </main>
        </div>
    );
};

export default Layout;
