import React, { useState } from 'react';
import { Package, Users, ShoppingCart, Shield, ArrowRight } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [userType, setUserType] = useState('vendor');
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    location: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {
      ...formData,
      type: userType,
      id: Date.now(),
      verified: true,
      rating: userType === 'supplier' ? 4.5 : 4.2,
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-400 via-red-400 to-pink-400">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Package className="h-16 w-16 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">FreshConnect</h1>
          <p className="text-white/90">Connect. Trade. Grow Together.</p>
        </div>

        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            onClick={() => setUserType('vendor')}
            className={`p-4 rounded-lg border-2 transition-all ${
              userType === 'vendor'
                ? 'border-white bg-white/20 text-white'
                : 'border-white/50 bg-white/10 text-white/70'
            }`}
          >
            <ShoppingCart className="h-8 w-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Street Vendor</div>
            <div className="text-xs opacity-75">Buy raw materials</div>
          </button>
          <button
            onClick={() => setUserType('supplier')}
            className={`p-4 rounded-lg border-2 transition-all ${
              userType === 'supplier'
                ? 'border-white bg-white/20 text-white'
                : 'border-white/50 bg-white/10 text-white/70'
            }`}
          >
            <Users className="h-8 w-8 mx-auto mb-2" />
            <div className="text-sm font-medium">Supplier</div>
            <div className="text-xs opacity-75">Sell raw materials</div>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white/95 backdrop-blur rounded-lg p-6 shadow-xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="+91 9876543210"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {userType === 'vendor' ? 'Business Name' : 'Company Name'}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder={userType === 'vendor' ? 'Ravi\'s Chaat Corner' : 'Fresh Produce Co.'}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Connaught Place, Delhi"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg font-medium flex items-center justify-center space-x-2 hover:shadow-lg transition-all"
          >
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-gray-600">
            <Shield className="h-4 w-4" />
            <span>Secure & Trusted Platform</span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;