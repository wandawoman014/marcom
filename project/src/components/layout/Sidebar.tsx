import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  PenTool, 
  BarChart3, 
  Upload, 
  Settings, 
  BellRing,
  LogOut,
  Target
} from 'lucide-react';
import { Link } from '../ui/Link';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const navItems = [
    { 
      icon: <LayoutDashboard size={18} />, 
      label: 'Dashboard', 
      href: '/dashboard',
      active: true 
    },
    { 
      icon: <FileText size={18} />, 
      label: 'Briefs', 
      href: '/briefs',
      active: false 
    },
    { 
      icon: <PenTool size={18} />, 
      label: 'Creative Studio', 
      href: '/creative',
      active: false
    },
    { 
      icon: <BarChart3 size={18} />, 
      label: 'Analytics', 
      href: '/analytics',
      active: false 
    },
    { 
      icon: <Upload size={18} />, 
      label: 'Publishing', 
      href: '/publishing',
      active: false 
    },
  ];

  return (
    <div className={`
      bg-white border-r border-gray-200 h-screen fixed top-0 left-0 z-40
      transition-all duration-300 ease-in-out
      ${collapsed ? 'w-16' : 'w-64'}
    `}>
      <div className="flex flex-col h-full">
        {/* Sidebar Header */}
        <div className="flex items-center h-16 px-4 border-b border-gray-200">
          <div className={`flex items-center ${collapsed ? 'justify-center w-full' : ''}`}>
            <Target className="h-8 w-8 text-red-600" />
            {!collapsed && (
              <span className="ml-2 text-xl font-semibold text-gray-900">BriefAI</span>
            )}
          </div>
          <button 
            onClick={onToggle}
            className={`ml-auto p-1 rounded-md hover:bg-gray-100 ${collapsed ? 'hidden' : ''}`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link 
                  href={item.href}
                  className={`
                    flex items-center px-3 py-2 text-sm font-medium rounded-md
                    ${item.active 
                      ? 'bg-red-50 text-red-700' 
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                    ${collapsed ? 'justify-center' : ''}
                  `}
                >
                  {item.icon}
                  {!collapsed && <span className="ml-3">{item.label}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export default Sidebar;