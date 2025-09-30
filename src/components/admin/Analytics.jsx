import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  ChartBarIcon,
  UsersIcon,
  ShoppingBagIcon,
  CurrencyDollarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CalendarIcon,
  FunnelIcon,
  TagIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import { fetchDashboardStats } from '../../store/slices/adminSlice';
import { Card, Button, Badge } from '../ui';

const Analytics = () => {
  const dispatch = useDispatch();
  const { dashboardStats, loading, error } = useSelector((state) => state.admin);

  // State for date range and filters
  const [dateRange, setDateRange] = useState('30d');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Load data on component mount
  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch, dateRange]);

  // Mock data for charts (in real app, this would come from API)
  const revenueData = [
    { name: 'Jan', revenue: 12000, orders: 120, customers: 80 },
    { name: 'Feb', revenue: 15000, orders: 150, customers: 95 },
    { name: 'Mar', revenue: 18000, orders: 180, customers: 110 },
    { name: 'Apr', revenue: 22000, orders: 220, customers: 135 },
    { name: 'May', revenue: 25000, orders: 250, customers: 160 },
    { name: 'Jun', revenue: 28000, orders: 280, customers: 180 },
    { name: 'Jul', revenue: 32000, orders: 320, customers: 200 },
    { name: 'Aug', revenue: 35000, orders: 350, customers: 220 },
    { name: 'Sep', revenue: 38000, orders: 380, customers: 240 },
    { name: 'Oct', revenue: 42000, orders: 420, customers: 260 },
    { name: 'Nov', revenue: 45000, orders: 450, customers: 280 },
    { name: 'Dec', revenue: 48000, orders: 480, customers: 300 }
  ];

  const categoryData = [
    { name: 'Engine Parts', value: 35, color: '#3B82F6' },
    { name: 'Brake System', value: 25, color: '#10B981' },
    { name: 'Electrical', value: 20, color: '#F59E0B' },
    { name: 'Suspension', value: 15, color: '#EF4444' },
    { name: 'Other', value: 5, color: '#8B5CF6' }
  ];

  const topProductsData = [
    { name: 'Brake Pads Set', sales: 250, revenue: 12500 },
    { name: 'Engine Oil Filter', sales: 220, revenue: 8800 },
    { name: 'Spark Plugs', sales: 200, revenue: 6000 },
    { name: 'Air Filter', sales: 180, revenue: 7200 },
    { name: 'Fuel Pump', sales: 150, revenue: 22500 }
  ];

  const trafficSourceData = [
    { name: 'Organic Search', value: 45, color: '#10B981' },
    { name: 'Direct', value: 25, color: '#3B82F6' },
    { name: 'Social Media', value: 15, color: '#F59E0B' },
    { name: 'Email', value: 10, color: '#8B5CF6' },
    { name: 'Referral', value: 5, color: '#EF4444' }
  ];

  const conversionFunnelData = [
    { stage: 'Visitors', value: 10000, percentage: 100 },
    { stage: 'Product Views', value: 4500, percentage: 45 },
    { stage: 'Add to Cart', value: 1800, percentage: 18 },
    { stage: 'Checkout', value: 900, percentage: 9 },
    { stage: 'Purchase', value: 540, percentage: 5.4 }
  ];

  const dailyActivityData = [
    { hour: '00:00', visitors: 120, orders: 5 },
    { hour: '01:00', visitors: 80, orders: 2 },
    { hour: '02:00', visitors: 60, orders: 1 },
    { hour: '03:00', visitors: 45, orders: 1 },
    { hour: '04:00', visitors: 35, orders: 0 },
    { hour: '05:00', visitors: 40, orders: 1 },
    { hour: '06:00', visitors: 85, orders: 3 },
    { hour: '07:00', visitors: 150, orders: 8 },
    { hour: '08:00', visitors: 250, orders: 15 },
    { hour: '09:00', visitors: 380, orders: 25 },
    { hour: '10:00', visitors: 450, orders: 32 },
    { hour: '11:00', visitors: 520, orders: 38 },
    { hour: '12:00', visitors: 580, orders: 42 },
    { hour: '13:00', visitors: 620, orders: 45 },
    { hour: '14:00', visitors: 680, orders: 50 },
    { hour: '15:00', visitors: 720, orders: 55 },
    { hour: '16:00', visitors: 750, orders: 58 },
    { hour: '17:00', visitors: 780, orders: 62 },
    { hour: '18:00', visitors: 850, orders: 68 },
    { hour: '19:00', visitors: 920, orders: 75 },
    { hour: '20:00', visitors: 880, orders: 70 },
    { hour: '21:00', visitors: 780, orders: 62 },
    { hour: '22:00', visitors: 650, orders: 48 },
    { hour: '23:00', visitors: 420, orders: 28 }
  ];

  // Calculate metrics
  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0);
  const totalOrders = revenueData.reduce((sum, item) => sum + item.orders, 0);
  const totalCustomers = revenueData.reduce((sum, item) => sum + item.customers, 0);
  const avgOrderValue = totalRevenue / totalOrders;

  // Growth calculations (comparing last month to previous)
  const lastMonthRevenue = revenueData[revenueData.length - 1]?.revenue || 0;
  const prevMonthRevenue = revenueData[revenueData.length - 2]?.revenue || 0;
  const revenueGrowth = prevMonthRevenue ? ((lastMonthRevenue - prevMonthRevenue) / prevMonthRevenue * 100) : 0;

  const lastMonthOrders = revenueData[revenueData.length - 1]?.orders || 0;
  const prevMonthOrders = revenueData[revenueData.length - 2]?.orders || 0;
  const ordersGrowth = prevMonthOrders ? ((lastMonthOrders - prevMonthOrders) / prevMonthOrders * 100) : 0;

  const lastMonthCustomers = revenueData[revenueData.length - 1]?.customers || 0;
  const prevMonthCustomers = revenueData[revenueData.length - 2]?.customers || 0;
  const customersGrowth = prevMonthCustomers ? ((lastMonthCustomers - prevMonthCustomers) / prevMonthCustomers * 100) : 0;

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Format percentage
  const formatPercentage = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;
  };

  // Format number
  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  // Custom tooltip for charts
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900">{label}</p>
          {payload.map((item, index) => (
            <p key={index} className="text-sm" style={{ color: item.color }}>
              {item.name}: {typeof item.value === 'number' && item.name.toLowerCase().includes('revenue') 
                ? formatCurrency(item.value) 
                : formatNumber(item.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
          <p className="text-gray-600">Comprehensive business insights and performance metrics</p>
        </div>
        
        {/* Date Range Selector */}
        <div className="flex items-center gap-2">
          <CalendarIcon className="h-5 w-5 text-gray-400" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
              <div className="flex items-center mt-2">
                {revenueGrowth >= 0 ? (
                  <ArrowUpIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ml-1 ${revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercentage(revenueGrowth)}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <CurrencyDollarIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(totalOrders)}</p>
              <div className="flex items-center mt-2">
                {ordersGrowth >= 0 ? (
                  <ArrowUpIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ml-1 ${ordersGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercentage(ordersGrowth)}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <ShoppingBagIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New Customers</p>
              <p className="text-2xl font-bold text-gray-900">{formatNumber(totalCustomers)}</p>
              <div className="flex items-center mt-2">
                {customersGrowth >= 0 ? (
                  <ArrowUpIcon className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-sm font-medium ml-1 ${customersGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatPercentage(customersGrowth)}
                </span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-purple-100 rounded-full">
              <UsersIcon className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(avgOrderValue)}</p>
              <div className="flex items-center mt-2">
                <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-600 ml-1">+5.2%</span>
                <span className="text-sm text-gray-500 ml-1">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <ChartBarIcon className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Revenue Trend Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Revenue Trend</h3>
            <p className="text-sm text-gray-600">Monthly revenue, orders, and customer growth</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={selectedMetric === 'revenue' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('revenue')}
            >
              Revenue
            </Button>
            <Button
              variant={selectedMetric === 'orders' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('orders')}
            >
              Orders
            </Button>
            <Button
              variant={selectedMetric === 'customers' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedMetric('customers')}
            >
              Customers
            </Button>
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis 
                stroke="#6B7280"
                tickFormatter={(value) => 
                  selectedMetric === 'revenue' ? formatCurrency(value) : formatNumber(value)
                }
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey={selectedMetric}
                stroke={selectedMetric === 'revenue' ? '#3B82F6' : selectedMetric === 'orders' ? '#10B981' : '#8B5CF6'}
                fillOpacity={1}
                fill={`url(#color${selectedMetric.charAt(0).toUpperCase() + selectedMetric.slice(1)})`}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Category */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Sales by Category</h3>
              <p className="text-sm text-gray-600">Revenue distribution across product categories</p>
            </div>
            <TagIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            {categoryData.map((category, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm text-gray-700">{category.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{category.value}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Traffic Sources */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Traffic Sources</h3>
              <p className="text-sm text-gray-600">Where your visitors are coming from</p>
            </div>
            <FunnelIcon className="h-5 w-5 text-gray-400" />
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficSourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {trafficSourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 space-y-2">
            {trafficSourceData.map((source, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: source.color }}
                  ></div>
                  <span className="text-sm text-gray-700">{source.name}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{source.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top Products and Conversion Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Products */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Top Selling Products</h3>
              <p className="text-sm text-gray-600">Best performing products by sales volume</p>
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topProductsData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis type="number" stroke="#6B7280" />
                <YAxis dataKey="name" type="category" width={100} stroke="#6B7280" />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'sales' ? formatNumber(value) : formatCurrency(value),
                    name === 'sales' ? 'Units Sold' : 'Revenue'
                  ]}
                />
                <Bar dataKey="sales" fill="#3B82F6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Conversion Funnel */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Conversion Funnel</h3>
              <p className="text-sm text-gray-600">Customer journey from visit to purchase</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {conversionFunnelData.map((stage, index) => (
              <div key={index} className="relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-gray-900">
                      {formatNumber(stage.value)}
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      {stage.percentage.toFixed(1)}%
                    </Badge>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${stage.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2">
              <ArrowTrendingUpIcon className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Conversion Rate</span>
            </div>
            <p className="text-2xl font-bold text-blue-900">5.4%</p>
            <p className="text-sm text-blue-700">Overall visitor to purchase conversion</p>
          </div>
        </Card>
      </div>

      {/* Daily Activity Chart */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Daily Activity</h3>
            <p className="text-sm text-gray-600">Hourly breakdown of visitors and orders</p>
          </div>
          <ClockIcon className="h-5 w-5 text-gray-400" />
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis 
                dataKey="hour" 
                stroke="#6B7280"
                tick={{ fontSize: 12 }}
                interval={2}
              />
              <YAxis stroke="#6B7280" />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line
                type="monotone"
                dataKey="visitors"
                stroke="#3B82F6"
                strokeWidth={2}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                name="Visitors"
              />
              <Line
                type="monotone"
                dataKey="orders"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                name="Orders"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">5.4%</div>
          <div className="text-sm text-gray-600">Conversion Rate</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-green-600">2.8%</div>
          <div className="text-sm text-gray-600">Bounce Rate</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">4.2</div>
          <div className="text-sm text-gray-600">Pages/Session</div>
        </Card>
        <Card className="p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">3:24</div>
          <div className="text-sm text-gray-600">Avg Session</div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;