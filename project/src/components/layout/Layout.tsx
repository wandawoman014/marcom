import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import { users } from '../../data/mockData';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // For the prototype, we'll use the first user as the logged-in user
  const currentUser = users[0];
  
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        onToggle={toggleSidebar} 
      />
      
      <div className={`
        flex-1 flex flex-col transition-all duration-300 ease-in-out
        ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
      `}>
        <Header 
          onMenuToggle={toggleSidebar}
          user={{
            name: currentUser.name,
            avatar: currentUser.avatar
          }}
        />
        
        <main className="flex-1 overflow-y-auto pt-16 pb-6">
          <div className="px-6 py-6 max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;