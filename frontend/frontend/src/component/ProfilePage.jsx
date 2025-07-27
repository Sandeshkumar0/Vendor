import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Phone, 
  Star, 
  Shield, 
  CreditCard, 
  Settings, 
  Bell, 
  HelpCircle, 
  LogOut,
  Edit3,
  ChevronRight
} from 'lucide-react';

const ProfilePage = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user.name,
    phone: user.phone,
    location: user.location,
    businessType: user.type === 'vendor' ? 'Street Food Vendor' : 'Raw Material Supplier'
  });

  const stats = [
    { label: 'Total Orders', value: '24', color: 'text-blue-600' },
    { label: 'Rating', value: user.rating, color: 'text-yellow-600' },
    { label: 'Trust Score', value: '92%', color: 'text-green-600' },
    { label: 'This Month', value: '₹12,450', color: 'text-purple-600' }
  ];

  const menuItems = [
    { icon: CreditCard, label: 'Payment Methods', hasNotification: false },
    { icon: Bell, label: 'Notifications', hasNotification: true },
    { icon: Shield, label: 'Privacy & Security', hasNotification: false },
    { icon: Settings, label: 'App Settings', hasNotification: false },
    { icon: HelpCircle, label: 'Help & Support', hasNotification: false },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">{profileData.name}</h2>
              <p className="text-orange-100">{profileData.businessType}</p>
              <div className="flex items-center space-x-1 mt-1">
                <Shield className="h-4 w-4" />
                <span className="text-sm">Verified Account</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="p-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
          >
            <Edit3 className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{profileData.location}</span>
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1">
              <Phone className="h-4 w-4" />
              <span className="text-sm">{profileData.phone}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-4 border shadow-sm">
            <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg p-4 border shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button className="flex flex-col items-center space-y-2 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
            <Star className="h-6 w-6 text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Rate Suppliers</span>
          </button>
          <button className="flex flex-col items-center space-y-2 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
            <CreditCard className="h-6 w-6 text-green-600" />
            <span className="text-sm font-medium text-green-600">Add Payment</span>
          </button>
        </div>
      </div>

      {/* Menu Items */}
      <div className="bg-white rounded-lg border shadow-sm">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b last:border-b-0"
          >
            <div className="flex items-center space-x-3">
              <item.icon className="h-5 w-5 text-gray-600" />
              <span className="text-gray-800">{item.label}</span>
            </div>
            <div className="flex items-center space-x-2">
              {item.hasNotification && (
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              )}
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </div>
          </button>
        ))}
      </div>

      {/* Account Actions */}
      <div className="bg-white rounded-lg border shadow-sm">
        <button className="w-full flex items-center justify-between p-4 hover:bg-red-50 transition-colors text-red-600">
          <div className="flex items-center space-x-3">
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </div>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Version Info */}
      <div className="text-center text-sm text-gray-500">
        <p>FreshConnect v1.0.0</p>
        <p>Made with ❤️ for street vendors</p>
      </div>
    </div>
  );
};

export default ProfilePage;