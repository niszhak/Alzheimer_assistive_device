import React, { ReactNode } from 'react';
import Navigation from './Navigation';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
      <Navigation />
      <main className="pb-20 pt-4 px-4 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;