import React from 'react';
import { TrendingUp, Package, Users, MessageCircle, Star, AlertCircle } from 'lucide-react';

const Dashboard = ({ user }) => {
  const isVendor = user.type === 'vendor';

  const vendorStats = [
    { label: 'Active Orders', value: '3', icon: Package, color: 'bg-blue-500' },
    { label: 'This Month Spent', value: '₹24,500', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Trusted Suppliers', value: '8', icon: Users, color: 'bg-purple-500' },
    { label: 'Unread Messages', value: '2', icon: MessageCircle, color: 'bg-orange-500' },
  ];

  const supplierStats = [
    { label: 'Active Orders', value: '12', icon: Package, color: 'bg-blue-500' },
    { label: 'This Month Revenue', value: '₹1,25,400', icon: TrendingUp, color: 'bg-green-500' },
    { label: 'Active Vendors', value: '24', icon: Users, color: 'bg-purple-500' },
    { label: 'Unread Messages', value: '5', icon: MessageCircle, color: 'bg-orange-500' },
  ];

  const stats = isVendor ? vendorStats : supplierStats;

  const recentOrders = [
    { id: 1, item: 'Onions', quantity: '10 kg', status: 'Delivered', amount: '₹350', vendor: 'Ramesh Supplier' },
    { id: 2, item: 'Tomatoes', quantity: '5 kg', status: 'In Transit', amount: '₹200', vendor: 'Fresh Veggies Co.' },
    { id: 3, item: 'Potatoes', quantity: '15 kg', status: 'Pending', amount: '₹450', vendor: 'Quality Foods' },
  ];

  const lowStock = [
    { item: 'Cooking Oil', current: '2L', minimum: '5L', urgency: 'high' },
    { item: 'Salt', current: '500g', minimum: '2kg', urgency: 'medium' },
    { item: 'Spices Mix', current: '100g', minimum: '500g', urgency: 'low' },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-4 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Welcome back, {user.name}!</h2>
            <p className="text-orange-100 text-sm">{user.location}</p>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-medium">{user.rating}</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Low Stock Alert (Vendor Only) */}
      {isVendor && (
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="flex items-center space-x-2 mb-3">
            <AlertCircle className="h-5 w-5 text-amber-500" />
            <h3 className="font-semibold text-gray-800">Low Stock Alert</h3>
          </div>
          <div className="space-y-2">
            {lowStock.map((item, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                <div>
                  <p className="text-sm font-medium text-gray-800">{item.item}</p>
                  <p className="text-xs text-gray-600">Current: {item.current} | Min: {item.minimum}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  item.urgency === 'high' ? 'bg-red-100 text-red-800' :
                  item.urgency === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-green-100 text-green-800'
                }`}>
                  {item.urgency.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Orders */}
      <div className="bg-white rounded-lg p-4 shadow-sm border">
        <h3 className="font-semibold text-gray-800 mb-3">Recent Orders</h3>
        <div className="space-y-3">
          {recentOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between py-2 border-b last:border-b-0">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">{order.item}</p>
                <p className="text-xs text-gray-600">{order.quantity} • {order.vendor}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-800">{order.amount}</p>
                <span className={`text-xs px-2 py-1 rounded ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                  order.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white border border-orange-200 rounded-lg p-4 text-center hover:bg-orange-50 transition-colors">
          <Package className="h-6 w-6 text-orange-500 mx-auto mb-2" />
          <span className="text-sm font-medium text-gray-800">
            {isVendor ? 'Browse Market' : 'Manage Inventory'}
          </span>
        </button>
        <button className="bg-white border border-orange-200 rounded-lg p-4 text-center hover:bg-orange-50 transition-colors">
          <MessageCircle className="h-6 w-6 text-orange-500 mx-auto mb-2" />
          <span className="text-sm font-medium text-gray-800">New Chat</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;