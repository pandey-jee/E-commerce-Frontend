import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboardStats } from '../../store/slices/adminSlice';
import { Card, Button } from '../../components/ui';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import socketService from '../../services/socket';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { dashboardStats: stats, loading } = useSelector(state => state.admin);
  
  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  // Socket.io real-time updates
  useEffect(() => {
    const handleDashboardUpdate = (data) => {
      console.log('Dashboard update received:', data);
      // Refresh dashboard stats when updates are received
      dispatch(fetchDashboardStats());
    };

    const handleRevenueUpdate = (data) => {
      console.log('Revenue update received:', data);
      dispatch(fetchDashboardStats());
    };

    // Subscribe to socket events
    socketService.on('dashboard_update', handleDashboardUpdate);
    socketService.on('revenue_update', handleRevenueUpdate);
    socketService.on('user_registered', handleDashboardUpdate);
    socketService.on('order_created', handleDashboardUpdate);
    socketService.on('product_created', handleDashboardUpdate);

    // Cleanup on component unmount
    return () => {
      socketService.off('dashboard_update', handleDashboardUpdate);
      socketService.off('revenue_update', handleRevenueUpdate);
      socketService.off('user_registered', handleDashboardUpdate);
      socketService.off('order_created', handleDashboardUpdate);
      socketService.off('product_created', handleDashboardUpdate);
    };
  }, [dispatch]);

  const statsCards = [
    {
      title: 'Total Revenue',
      value: `₹${stats?.totalRevenue?.toLocaleString() || '0'}`,
      change: '+12.5%',
      changeType: 'positive',
      icon: (
        <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
        </svg>
      )
    },
    {
      title: 'Total Orders',
      value: stats?.totalOrders?.toLocaleString() || '0',
      change: '+8.2%',
      changeType: 'positive',
      icon: (
        <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts?.toLocaleString() || '0',
      change: '+3.1%',
      changeType: 'positive',
      icon: (
        <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      )
    },
    {
      title: 'Total Users',
      value: stats?.totalUsers?.toLocaleString() || '0',
      change: '+5.4%',
      changeType: 'positive',
      icon: (
        <svg className="h-8 w-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening.</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" size="sm">
            Export Report
          </Button>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => dispatch(fetchDashboardStats())}
            disabled={loading}
          >
            {loading ? 'Refreshing...' : 'Refresh Data'}
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
                <div className="flex items-center mt-2">
                  <span className={`text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </span>
                  <span className="text-sm text-gray-500 ml-2">from last month</span>
                </div>
              </div>
              <div className="flex-shrink-0">
                {stat.icon}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Revenue Overview</h3>
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart will be implemented here</p>
          </div>
        </Card>

        {/* Order Status */}
        <Card className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Order Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Pending</span>
              <span className="text-sm text-gray-900">{stats?.pendingOrders || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Processing</span>
              <span className="text-sm text-gray-900">{stats?.processingOrders || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Shipped</span>
              <span className="text-sm text-gray-900">{stats?.shippedOrders || 0}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Delivered</span>
              <span className="text-sm text-gray-900">{stats?.deliveredOrders || 0}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Orders and Low Stock */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Recent Orders</h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {Array.isArray(stats?.recentOrders) && stats.recentOrders.length > 0 ? (
              stats.recentOrders.map((order) => (
              <div key={order._id} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                <div>
                  <p className="text-sm font-medium text-gray-900">#{order.orderNumber}</p>
                  <p className="text-sm text-gray-500">{order.customer?.name}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">₹{order.total?.toLocaleString()}</p>
                  <p className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </p>
                </div>
              </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No recent orders</p>
            )}
          </div>
        </Card>

        {/* Low Stock Alert */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-900">Low Stock Alert</h3>
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </div>
          <div className="space-y-4">
            {Array.isArray(stats?.lowStockProducts) && stats.lowStockProducts.length > 0 ? (
              stats.lowStockProducts.map((product) => (
                <div key={product._id} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                <div className="flex items-center space-x-3">
                  <img
                    src={product.images?.[0] || '/api/placeholder/40/40'}
                    alt={product.name}
                    className="h-10 w-10 rounded-lg object-cover"
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{product.name}</p>
                    <p className="text-sm text-gray-500">{product.category?.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-red-600">{product.stock?.quantity || 0} left</p>
                  <p className="text-xs text-gray-500">Min: {product.stock?.lowStockThreshold || 10}</p>
                </div>
              </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">All products in stock</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;