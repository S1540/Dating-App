import React, { useState } from "react";
import {
  Heart,
  MessageCircle,
  Search,
  Bell,
  User,
  Menu,
  X,
} from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState(3);

  return (
    <>
      <header className="max-w-full w-full bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 shadow-2xl sticky top-0 z-50 border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-2 cursor-pointer group">
              <div className="relative">
                <Heart className="w-8 h-8 text-purple-400 fill-purple-400 group-hover:scale-110 group-hover:text-pink-400 group-hover:fill-pink-400 transition-all duration-300" />
                <div className="absolute inset-0 bg-purple-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity"></div>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                Love<span className="text-purple-400">Loop</span>
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition-colors duration-300 font-medium flex items-center space-x-2 group"
              >
                <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Discover</span>
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition-colors duration-300 font-medium flex items-center space-x-2 group"
              >
                <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Chats</span>
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition-colors duration-300 font-medium relative group"
              >
                <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
                {notifications > 0 && (
                  <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse shadow-lg shadow-purple-500/50">
                    {notifications}
                  </span>
                )}
              </a>
            </nav>

            {/* Desktop Profile Button */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:from-purple-500 hover:to-pink-500 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-purple-500/50">
                Profile
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-purple-400 hover:text-pink-400 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3 bg-gray-800/50 rounded-lg p-4 mt-2 backdrop-blur-sm">
              <a
                href="#"
                className=" text-gray-300 hover:text-purple-400 transition-colors py-2 font-medium flex items-center space-x-2"
              >
                <Search className="w-5 h-5" />
                <span>Discover</span>
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-purple-400 transition-colors py-2 font-medium flex items-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chats</span>
              </a>
              <a
                href="#"
                className=" text-gray-300 hover:text-purple-400 transition-colors py-2 font-medium flex items-center space-x-2 relative"
              >
                <Bell className="w-5 h-5" />
                <span>Notifications</span>
                {notifications > 0 && (
                  <span className="bg-purple-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ml-2 shadow-lg shadow-purple-500/50">
                    {notifications}
                  </span>
                )}
              </a>
              <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold hover:from-purple-500 hover:to-pink-500 transition-all duration-300 mt-2 shadow-lg shadow-purple-500/50">
                Profile
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
