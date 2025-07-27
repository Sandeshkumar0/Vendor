import React, { useState, useEffect } from 'react';
import {
  User,
  MessageCircle,
  Package,
  TrendingUp,
  Shield,
  Wifi,
  WifiOff,
} from 'lucide-react';

import LoginPage from './component/LoginPage.jsx';
import Dashboard from './component/Dashboard.jsx';
import Marketplace from './component/Marketplace.jsx';
import ChatSystem from './component/ChatSystem.jsx';
import OrderManagement from './component/OrderManagement.jsx';
import ProfilePage from './component/ProfilePage.jsx';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!currentUser) {
    return <LoginPage onLogin={setCurrentUser} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={currentUser} />;
      case 'marketplace':
        return <Marketplace user={currentUser} />;
      case 'chat':
        return <ChatSystem user={currentUser} />;
      case 'orders':
        return <OrderManagement user={currentUser} />;
      case 'profile':
        return <ProfilePage user={currentUser} />;
      default:
        return <Dashboard user={currentUser} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Package className="h-6 w-6 text-orange-500" />
            <span className="font-bold text-gray-800">FreshConnect</span>
          </div>
          <div className="flex items-center space-x-2">
            {isOnline ? (
              <Wifi className="h-4 w-4 text-green-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-red-500" />
            )}
            <span className="px-2 py-1 text-xs rounded-full bg-orange-100 text-orange-800">
              {currentUser.type === 'vendor' ? 'Vendor' : 'Supplier'}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto pb-20">{renderContent()}</main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t">
        <div className="max-w-md mx-auto px-4">
          <div className="flex justify-around py-2">
            {[
              { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
              { id: 'marketplace', icon: Package, label: 'Market' },
              { id: 'chat', icon: MessageCircle, label: 'Chat' },
              { id: 'orders', icon: Shield, label: 'Orders' },
              { id: 'profile', icon: User, label: 'Profile' },
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors ${
                  activeTab === id
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-gray-600 hover:text-orange-600'
                }`}
              >
                <Icon className="h-5 w-5 mb-1" />
                <span className="text-xs">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default App;
