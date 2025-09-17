import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
  { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Patients', path: '/patient-management', icon: 'Users' },
  { label: 'Search', path: '/ayush-term-search', icon: 'Search' },
  { label: 'History', path: '/mapping-history', icon: 'History' }];


  const patientSubItems = [
  { label: 'Registration', path: '/patient-registration' },
  { label: 'Management', path: '/patient-management' },
  { label: 'Diagnosis Entry', path: '/diagnosis-entry' }];


  const isActiveRoute = (path) => {
    if (path === '/patient-management') {
      return ['/patient-registration', '/patient-management', '/diagnosis-entry']?.includes(location?.pathname);
    }
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border medical-shadow-sm">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
            <Icon name="Stethoscope" size={24} color="white" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-foreground">AYUSH-ICD</span>
            <span className="text-xs text-muted-foreground font-medium">Mapper</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) =>
          <div key={item?.path} className="relative group">
              <Link
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium medical-transition ${
              isActiveRoute(item?.path) ?
              'bg-primary text-primary-foreground' :
              'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }>

                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </Link>

              {/* Patient Submenu */}
              {item?.path === '/patient-management' &&
            <div className="absolute top-full left-0 mt-1 w-48 bg-popover border border-border rounded-lg medical-shadow-md opacity-0 invisible group-hover:opacity-100 group-hover:visible medical-transition-slow z-10">
                  <div className="py-2">
                    {patientSubItems?.map((subItem) =>
                <Link
                  key={subItem?.path}
                  to={subItem?.path}
                  className={`block px-4 py-2 text-sm medical-transition ${
                  location?.pathname === subItem?.path ?
                  'bg-accent text-accent-foreground' :
                  'text-popover-foreground hover:bg-muted'}`
                  }>

                        {subItem?.label}
                      </Link>
                )}
                  </div>
                </div>
            }
            </div>
          )}
        </nav>

        {/* User Actions */}
        <div className="hidden md:flex items-center space-x-3">
          <Button variant="ghost" size="sm" iconName="Bell" iconPosition="left">
            Notifications
          </Button>
          <div className="w-px h-6 bg-border"></div>
          <Button variant="ghost" size="sm" iconName="Settings" iconPosition="left">
            Settings
          </Button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="User" size={16} color="white" />
            </div>
            <span className="text-sm font-medium text-foreground">Dr. Suraj</span>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={toggleMobileMenu}
          iconName={isMobileMenuOpen ? "X" : "Menu"} />

      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen &&
      <div className="md:hidden bg-card border-t border-border">
          <nav className="px-4 py-4 space-y-2">
            {navigationItems?.map((item) =>
          <div key={item?.path}>
                <Link
              to={item?.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium medical-transition ${
              isActiveRoute(item?.path) ?
              'bg-primary text-primary-foreground' :
              'text-muted-foreground hover:text-foreground hover:bg-muted'}`
              }>

                  <Icon name={item?.icon} size={20} />
                  <span>{item?.label}</span>
                </Link>

                {/* Mobile Patient Submenu */}
                {item?.path === '/patient-management' &&
            <div className="ml-6 mt-2 space-y-1">
                    {patientSubItems?.map((subItem) =>
              <Link
                key={subItem?.path}
                to={subItem?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2 text-sm rounded-lg medical-transition ${
                location?.pathname === subItem?.path ?
                'bg-accent text-accent-foreground' :
                'text-muted-foreground hover:text-foreground hover:bg-muted'}`
                }>

                        {subItem?.label}
                      </Link>
              )}
                  </div>
            }
              </div>
          )}

            {/* Mobile User Actions */}
            <div className="pt-4 mt-4 border-t border-border space-y-2">
              <Button variant="ghost" size="sm" fullWidth iconName="Bell" iconPosition="left">
                Notifications
              </Button>
              <Button variant="ghost" size="sm" fullWidth iconName="Settings" iconPosition="left">
                Settings
              </Button>
              <div className="flex items-center space-x-3 px-4 py-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="User" size={16} color="white" />
                </div>
                <span className="text-sm font-medium text-foreground">Dr. Smith</span>
              </div>
            </div>
          </nav>
        </div>
      }
    </header>);

};

export default Header;