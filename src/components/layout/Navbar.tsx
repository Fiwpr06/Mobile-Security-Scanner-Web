import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Shield, LayoutDashboard, Github, Menu, X, History } from 'lucide-react';
import { useConfigStore } from '@/store/configStore';
import { useAuthStore } from '@/store/authStore';

export const Navbar: React.FC = () => {
  const { config } = useConfigStore();
  const { user, logout } = useAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Scanner', icon: Shield },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  if (user) {
    links.push({ to: '/history', label: 'History', icon: History });
  }

  return (
    <nav className="border-b border-border bg-bg-surface/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex justify-between items-center h-16">
          {/* Left: Logo */}
          <div className="flex items-center z-10">
            <NavLink to="/" className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold tracking-tight">SafeSurf</span>
            </NavLink>
          </div>
            
          {/* Center: Links */}
          <div className="hidden md:flex absolute inset-0 justify-center items-center pointer-events-none">
            <div className="flex space-x-1 pointer-events-auto bg-bg-surface/50 rounded-lg p-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive 
                        ? 'text-primary bg-primary/10' 
                        : 'text-text-muted hover:text-text-primary hover:bg-bg-elevated'
                    }`
                  }
                >
                  <link.icon className="w-4 h-4 mr-2" />
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
          
          {/* Right: Actions */}
          <div className="hidden md:flex items-center space-x-4 z-10">
            {config && (
              <div className="flex items-center space-x-2 text-xs text-text-muted mr-4" title="API Status: Healthy">
                <span className="w-2 h-2 rounded-full bg-safe animate-pulse"></span>
                <span>Systems Online</span>
              </div>
            )}
            
            {user ? (
              <div className="flex items-center space-x-4 ml-4 border-l border-border pl-4">
                <span className="text-sm font-medium text-text-primary">
                  {user.username}
                </span>
                <button
                  onClick={logout}
                  className="text-sm text-text-muted hover:text-text-primary transition-colors"
                  id="nav-logout-btn"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 ml-4 border-l border-border pl-4">
                <NavLink
                  to="/login"
                  className="text-sm text-text-muted hover:text-text-primary transition-colors"
                  id="nav-login-link"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  className="px-3 py-1.5 text-sm font-medium text-bg-surface bg-primary rounded-md hover:bg-primary/90 transition-colors"
                  id="nav-signup-link"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
            
            <a 
              href="https://github.com/your-username/safesurf" 
              target="_blank" 
              rel="noreferrer"
              aria-label="GitHub Repository"
              className="text-text-muted hover:text-text-primary transition-colors ml-4"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="text-text-muted hover:text-text-primary"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-bg-surface animate-in slide-in-from-top-4">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center px-3 py-2 rounded-md text-base font-medium ${
                    isActive 
                      ? 'text-primary bg-primary/10' 
                      : 'text-text-muted hover:text-text-primary hover:bg-bg-elevated'
                  }`
                }
              >
                <link.icon className="w-5 h-5 mr-3" />
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
