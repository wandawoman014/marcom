import React from 'react';
import { Search, Bell, Menu, User, Zap } from 'lucide-react';
import Button from '../ui/Button';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';

interface HeaderProps {
  onMenuToggle: () => void;
  user: {
    name: string;
    avatar: string;
  };
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle, user }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-0 z-30 flex items-center">
      <div className="flex-1 flex items-center justify-between px-4 sm:px-6">
        <div className="flex items-center">
          <button
            onClick={onMenuToggle}
            className="p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 lg:hidden"
          >
            <Menu size={20} />
          </button>
          <div className="relative ml-4 lg:ml-0">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <Button 
            variant="primary" 
            size="sm" 
            icon={<Zap size={16} />}
          >
            AI Assistant
          </Button>
          
          <div className="relative">
            <button className="p-1 rounded-full text-gray-500 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500">
              <Bell size={20} />
              <span className="absolute top-0 right-0 h-2 w-2 bg-red-600 rounded-full"></span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <Avatar src={user.avatar} alt={user.name} size="sm" />
            <div className="hidden md:flex flex-col">
              <span className="text-sm font-medium text-gray-900">{user.name}</span>
              <Badge variant="primary" className="text-xs">Brand Manager</Badge>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;