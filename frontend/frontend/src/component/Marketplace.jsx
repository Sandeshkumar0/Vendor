import React, { useState } from 'react';
import { Search, Filter, Star, MapPin, MessageCircle, ShoppingCart, Truck } from 'lucide-react';

const Marketplace = ({ user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Vegetables', 'Spices', 'Oil & Ghee', 'Grains', 'Dairy'];

  const suppliers = [
    {
      id: 1,
      name: 'Fresh Veggies Co.',
      location: 'Azadpur Mandi, Delhi',
      rating: 4.8,
      deliveryTime: '2-4 hours',
      minOrder: 500,
      speciality: 'Premium vegetables',
      verified: true,
      items: [
        { name: 'Onions', price: 35, unit: 'kg', minOrder: 5, stock: 100 },
        { name: 'Tomatoes', price: 40, unit: 'kg', minOrder: 3, stock: 50 },
        { name: 'Potatoes', price: 30, unit: 'kg', minOrder: 10, stock: 200 },
      ]
    },
    {
      id: 2,
      name: 'Quality Spice House',
      location: 'Khari Baoli, Delhi',
      rating: 4.6,
      deliveryTime: '4-6 hours',
      minOrder: 300,
      speciality: 'Authentic spices',
      verified: true,
      items: [
        { name: 'Turmeric Powder', price: 120, unit: 'kg', minOrder: 1, stock: 25 },
        { name: 'Red Chili Powder', price: 180, unit: 'kg', minOrder: 1, stock: 30 },
        { name: 'Garam Masala', price: 250, unit: 'kg', minOrder: 0.5, stock: 15 },
      ]
    },
    {
      id: 3,
      name: 'Bulk Foods Supplier',
      location: 'Okhla, Delhi',
      rating: 4.4,
      deliveryTime: '6-8 hours',
      minOrder: 1000,
      speciality: 'Wholesale rates',
      verified: false,
      items: [
        { name: 'Cooking Oil', price: 150, unit: 'L', minOrder: 5, stock: 80 },
        { name: 'Basmati Rice', price: 80, unit: 'kg', minOrder: 10, stock: 500 },
        { name: 'Wheat Flour', price: 45, unit: 'kg', minOrder: 25, stock: 300 },
      ]
    }
  ];

  const filteredSuppliers = suppliers.filter(supplier => {
    const matchesSearch = supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      supplier.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesSearch;
  });

  return (
    <div className="p-4 space-y-4">
      {/* Search and Filter */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search suppliers or items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Suppliers List */}
      <div className="space-y-4">
        {filteredSuppliers.map((supplier) => (
          <div key={supplier.id} className="bg-white rounded-lg p-4 shadow-sm border">
            {/* Supplier Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-semibold text-gray-800">{supplier.name}</h3>
                  {supplier.verified && (
                    <div className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">
                      Verified
                    </div>
                  )}
                </div>
                <div className="flex items-center text-sm text-gray-600 space-x-3 mb-2">
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-3 w-3" />
                    <span>{supplier.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-3 w-3 fill-current text-yellow-400" />
                    <span>{supplier.rating}</span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-gray-500 space-x-3">
                  <div className="flex items-center space-x-1">
                    <Truck className="h-3 w-3" />
                    <span>{supplier.deliveryTime}</span>
                  </div>
                  <span>Min Order: ₹{supplier.minOrder}</span>
                </div>
              </div>
              <button className="p-2 text-orange-500 hover:bg-orange-50 rounded-lg">
                <MessageCircle className="h-5 w-5" />
              </button>
            </div>

            {/* Items */}
            <div className="space-y-2">
              {supplier.items.slice(0, 3).map((item, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-t">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-600">Min: {item.minOrder} {item.unit} | Stock: {item.stock} {item.unit}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-800">₹{item.price}/{item.unit}</p>
                    <button className="text-xs text-orange-600 hover:text-orange-700 font-medium">
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex space-x-2 mt-3 pt-3 border-t">
              <button className="flex-1 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
                Quick Order
              </button>
              <button className="flex-1 border border-orange-200 text-orange-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-50 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Button */}
      <div className="fixed bottom-20 right-4">
        <button className="bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors">
          <ShoppingCart className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default Marketplace;