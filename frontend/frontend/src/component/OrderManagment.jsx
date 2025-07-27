import React, { useState } from 'react';
import { Package, Clock, CheckCircle, XCircle, MapPin, Phone, MoreHorizontal } from 'lucide-react';

const OrderManagement = ({ user }) => {
  const [selectedTab, setSelectedTab] = useState('active');

  const orders = [
    {
      id: 'ORD001',
      supplier: 'Fresh Veggies Co.',
      items: [
        { name: 'Onions', quantity: '10 kg', price: 330 },
        { name: 'Tomatoes', quantity: '5 kg', price: 200 }
      ],
      total: 530,
      status: 'confirmed',
      deliveryTime: 'Today, 3:00 PM',
      orderDate: '2024-01-15',
      supplierPhone: '+91 9876543210',
      deliveryAddress: 'Connaught Place, Delhi'
    },
    {
      id: 'ORD002',
      supplier: 'Quality Spice House',
      items: [
        { name: 'Turmeric Powder', quantity: '2 kg', price: 240 },
        { name: 'Red Chilli Powder', quantity: '1 kg', price: 180 }
      ],
      total: 420,
      status: 'in_transit',
      deliveryTime: 'Today, 5:00 PM',
      orderDate: '2024-01-15',
      supplierPhone: '+91 8765432109',
      deliveryAddress: 'Connaught Place, Delhi'
    },
    {
      id: 'ORD003',
      supplier: 'Bulk Foods Supplier',
      items: [
        { name: 'Cooking Oil', quantity: '5 L', price: 750 }
      ],
      total: 750,
      status: 'delivered',
      deliveryTime: 'Yesterday, 2:00 PM',
      orderDate: '2024-01-14',
      supplierPhone: '+91 7654321098',
      deliveryAddress: 'Connaught Place, Delhi'
    },
    {
      id: 'ORD004',
      supplier: 'Metro Vegetables',
      items: [
        { name: 'Potatoes', quantity: '15 kg', price: 450 }
      ],
      total: 450,
      status: 'cancelled',
      deliveryTime: 'Cancelled',
      orderDate: '2024-01-13',
      supplierPhone: '+91 6543210987',
      deliveryAddress: 'Connaught Place, Delhi'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'in_transit':
        return 'bg-yellow-100 text-yellow-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <Clock className="h-4 w-4" />;
      case 'in_transit':
        return <Package className="h-4 w-4" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const filteredOrders = orders.filter(order => {
    if (selectedTab === 'active') {
      return order.status === 'confirmed' || order.status === 'in_transit';
    } else if (selectedTab === 'completed') {
      return order.status === 'delivered';
    } else if (selectedTab === 'cancelled') {
      return order.status === 'cancelled';
    }
    return true;
  });

  const tabs = [
    { id: 'active', label: 'Active', count: orders.filter(o => o.status === 'confirmed' || o.status === 'in_transit').length },
    { id: 'completed', label: 'Completed', count: orders.filter(o => o.status === 'delivered').length },
    { id: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length }
  ];

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">My Orders</h2>

      {/* Tabs */}
      <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              selectedTab === tab.id
                ? 'bg-white text-orange-600 shadow-sm'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-lg p-4 border shadow-sm">
            {/* Order Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                  {getStatusIcon(order.status)}
                  <span className="capitalize">{order.status.replace('_', ' ')}</span>
                </div>
                <span className="text-sm text-gray-600">#{order.id}</span>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded">
                <MoreHorizontal className="h-4 w-4 text-gray-600" />
              </button>
            </div>

            {/* Supplier Info */}
            <div className="mb-3">
              <h3 className="font-semibold text-gray-800 mb-1">{order.supplier}</h3>
              <div className="flex items-center text-sm text-gray-600 space-x-3">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{order.deliveryAddress}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{order.deliveryTime}</span>
                </div>
              </div>
            </div>

            {/* Items */}
            <div className="mb-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-1">
                  <span className="text-sm text-gray-700">{item.name} ({item.quantity})</span>
                  <span className="text-sm font-medium text-gray-800">₹{item.price}</span>
                </div>
              ))}
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-gray-800">Total</span>
                  <span className="font-semibold text-gray-800">₹{order.total}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-2">
              {order.status === 'confirmed' && (
                <>
                  <button className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg text-sm font-medium hover:bg-red-100">
                    Cancel Order
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Phone className="h-4 w-4 text-gray-600" />
                  </button>
                </>
              )}
              {order.status === 'in_transit' && (
                <>
                  <button className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-medium hover:bg-blue-100">
                    Track Order
                  </button>
                  <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    <Phone className="h-4 w-4 text-gray-600" />
                  </button>
                </>
              )}
              {order.status === 'delivered' && (
                <button className="flex-1 bg-orange-50 text-orange-600 py-2 rounded-lg text-sm font-medium hover:bg-orange-100">
                  Reorder
                </button>
              )}
              {order.status === 'cancelled' && (
                <button className="flex-1 bg-orange-50 text-orange-600 py-2 rounded-lg text-sm font-medium hover:bg-orange-100">
                  Order Again
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-8">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No orders found</p>
        </div>
      )}
    </div>
  );
};

export default OrderManagement;