import React from 'react';
import { Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2024 SwiftCharge. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-gray-600 text-sm">Support</a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-400 flex items-center justify-center gap-1">
          Made with <Heart size={12} className="text-red-400 fill-current" /> by Senior Frontend Eng.
        </div>
      </div>
    </footer>
  );
};
