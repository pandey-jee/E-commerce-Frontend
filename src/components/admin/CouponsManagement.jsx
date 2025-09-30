import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  TagIcon,
  PercentBadgeIcon,
  CalendarIcon,
  UsersIcon,
  ChartBarIcon,
  XMarkIcon,
  CheckIcon
} from '@heroicons/react/24/outline';
import { fetchCoupons, createCoupon, updateCoupon, deleteCoupon } from '../../store/slices/adminSlice';
import { fetchCategories } from '../../store/slices/adminSlice';
import { Button, Card, Input, Badge, Modal, Alert } from '../ui';

const CouponsManagement = () => {
  const dispatch = useDispatch();
  const { coupons, categories, loading, error } = useSelector((state) => state.admin);

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    type: 'percentage',
    value: '',
    minimumAmount: '',
    maximumDiscount: '',
    usageLimit: '',
    userLimit: '1',
    validFrom: '',
    validTo: '',
    isActive: true,
    applicableCategories: [],
    applicableProducts: [],
    excludedCategories: [],
    excludedProducts: []
  });

  const [formErrors, setFormErrors] = useState({});

  // Load data on component mount
  useEffect(() => {
    const params = {
      page: currentPage,
      limit: pageSize,
      search: searchTerm,
      status: filterStatus,
      type: filterType,
      sortBy,
      sortOrder
    };
    dispatch(fetchCoupons(params));
    dispatch(fetchCategories());
  }, [dispatch, currentPage, pageSize, searchTerm, filterStatus, filterType, sortBy, sortOrder]);

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle filter changes
  const handleFilterChange = (filterName, value) => {
    if (filterName === 'status') setFilterStatus(value);
    if (filterName === 'type') setFilterType(value);
    setCurrentPage(1);
  };

  // Handle sort changes
  const handleSortChange = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  // Form validation
  const validateForm = () => {
    const errors = {};

    if (!formData.code.trim()) errors.code = 'Coupon code is required';
    if (!formData.name.trim()) errors.name = 'Coupon name is required';
    if (!formData.value || formData.value <= 0) errors.value = 'Value must be greater than 0';
    if (formData.type === 'percentage' && formData.value > 100) {
      errors.value = 'Percentage cannot exceed 100%';
    }
    if (!formData.validTo) errors.validTo = 'Expiry date is required';
    if (formData.validFrom && formData.validTo && new Date(formData.validFrom) >= new Date(formData.validTo)) {
      errors.validTo = 'Expiry date must be after start date';
    }
    if (formData.minimumAmount && formData.minimumAmount < 0) {
      errors.minimumAmount = 'Minimum amount cannot be negative';
    }
    if (formData.maximumDiscount && formData.maximumDiscount < 0) {
      errors.maximumDiscount = 'Maximum discount cannot be negative';
    }
    if (formData.usageLimit && formData.usageLimit < 1) {
      errors.usageLimit = 'Usage limit must be at least 1';
    }
    if (formData.userLimit && formData.userLimit < 1) {
      errors.userLimit = 'User limit must be at least 1';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form changes
  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle array field changes (categories, products)
  const handleArrayFieldChange = (fieldName, values) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: values
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      code: '',
      name: '',
      description: '',
      type: 'percentage',
      value: '',
      minimumAmount: '',
      maximumDiscount: '',
      usageLimit: '',
      userLimit: '1',
      validFrom: '',
      validTo: '',
      isActive: true,
      applicableCategories: [],
      applicableProducts: [],
      excludedCategories: [],
      excludedProducts: []
    });
    setFormErrors({});
  };

  // Handle create coupon
  const handleCreateCoupon = async () => {
    if (!validateForm()) return;

    try {
      const couponData = {
        ...formData,
        code: formData.code.toUpperCase(),
        value: parseFloat(formData.value),
        minimumAmount: formData.minimumAmount ? parseFloat(formData.minimumAmount) : 0,
        maximumDiscount: formData.maximumDiscount ? parseFloat(formData.maximumDiscount) : null,
        usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : null,
        userLimit: parseInt(formData.userLimit)
      };

      await dispatch(createCoupon(couponData)).unwrap();
      setShowCreateModal(false);
      resetForm();
      // Refresh the list
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm,
        status: filterStatus,
        type: filterType,
        sortBy,
        sortOrder
      };
      dispatch(fetchCoupons(params));
    } catch (error) {
      console.error('Error creating coupon:', error);
    }
  };

  // Handle edit coupon
  const handleEditCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setFormData({
      code: coupon.code,
      name: coupon.name,
      description: coupon.description || '',
      type: coupon.type,
      value: coupon.value.toString(),
      minimumAmount: coupon.minimumAmount ? coupon.minimumAmount.toString() : '',
      maximumDiscount: coupon.maximumDiscount ? coupon.maximumDiscount.toString() : '',
      usageLimit: coupon.usageLimit ? coupon.usageLimit.toString() : '',
      userLimit: coupon.userLimit.toString(),
      validFrom: coupon.validFrom ? new Date(coupon.validFrom).toISOString().split('T')[0] : '',
      validTo: new Date(coupon.validTo).toISOString().split('T')[0],
      isActive: coupon.isActive,
      applicableCategories: coupon.applicableCategories?.map(cat => cat._id) || [],
      applicableProducts: coupon.applicableProducts?.map(prod => prod._id) || [],
      excludedCategories: coupon.excludedCategories?.map(cat => cat._id) || [],
      excludedProducts: coupon.excludedProducts?.map(prod => prod._id) || []
    });
    setShowEditModal(true);
  };

  // Handle update coupon
  const handleUpdateCoupon = async () => {
    if (!validateForm()) return;

    try {
      const couponData = {
        ...formData,
        code: formData.code.toUpperCase(),
        value: parseFloat(formData.value),
        minimumAmount: formData.minimumAmount ? parseFloat(formData.minimumAmount) : 0,
        maximumDiscount: formData.maximumDiscount ? parseFloat(formData.maximumDiscount) : null,
        usageLimit: formData.usageLimit ? parseInt(formData.usageLimit) : null,
        userLimit: parseInt(formData.userLimit)
      };

      await dispatch(updateCoupon({ couponId: selectedCoupon._id, couponData })).unwrap();
      setShowEditModal(false);
      resetForm();
      setSelectedCoupon(null);
      // Refresh the list
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm,
        status: filterStatus,
        type: filterType,
        sortBy,
        sortOrder
      };
      dispatch(fetchCoupons(params));
    } catch (error) {
      console.error('Error updating coupon:', error);
    }
  };

  // Handle delete coupon
  const handleDeleteCoupon = async () => {
    try {
      await dispatch(deleteCoupon(selectedCoupon._id)).unwrap();
      setShowDeleteModal(false);
      setSelectedCoupon(null);
      // Refresh the list
      const params = {
        page: currentPage,
        limit: pageSize,
        search: searchTerm,
        status: filterStatus,
        type: filterType,
        sortBy,
        sortOrder
      };
      dispatch(fetchCoupons(params));
    } catch (error) {
      console.error('Error deleting coupon:', error);
    }
  };

  // Handle view coupon
  const handleViewCoupon = (coupon) => {
    setSelectedCoupon(coupon);
    setShowViewModal(true);
  };

  // Get status badge
  const getStatusBadge = (coupon) => {
    const now = new Date();
    const validTo = new Date(coupon.validTo);
    const validFrom = new Date(coupon.validFrom);

    if (!coupon.isActive) {
      return <Badge variant="secondary">Inactive</Badge>;
    } else if (validTo < now) {
      return <Badge variant="destructive">Expired</Badge>;
    } else if (validFrom > now) {
      return <Badge variant="warning">Scheduled</Badge>;
    } else {
      return <Badge variant="success">Active</Badge>;
    }
  };

  // Format date
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Format discount value
  const formatDiscount = (coupon) => {
    if (coupon.type === 'percentage') {
      return `${coupon.value}%`;
    } else {
      return `$${coupon.value.toFixed(2)}`;
    }
  };

  // Get usage percentage
  const getUsagePercentage = (coupon) => {
    if (!coupon.usageLimit) return 0;
    return Math.round((coupon.usedCount / coupon.usageLimit) * 100);
  };

  // Pagination calculations
  const totalCoupons = coupons?.pagination?.totalCount || 0;
  const totalPages = coupons?.pagination?.totalPages || 1;
  const currentCoupons = coupons?.coupons || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Coupons Management</h1>
          <p className="text-gray-600">Create and manage discount coupons</p>
        </div>
        <Button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2"
        >
          <PlusIcon className="h-4 w-4" />
          Create Coupon
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search coupons..."
                value={searchTerm}
                onChange={handleSearch}
                className="pl-10"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <select
              value={filterStatus}
              onChange={(e) => handleFilterChange('status', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="expired">Expired</option>
              <option value="inactive">Inactive</option>
            </select>

            <select
              value={filterType}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="percentage">Percentage</option>
              <option value="fixed">Fixed Amount</option>
            </select>

            <select
              value={pageSize}
              onChange={(e) => setPageSize(parseInt(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="5">5 per page</option>
              <option value="10">10 per page</option>
              <option value="25">25 per page</option>
              <option value="50">50 per page</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Error Alert */}
      {error && (
        <Alert variant="destructive" className="mb-6">
          {error}
        </Alert>
      )}

      {/* Coupons Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSortChange('code')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Code</span>
                    <TagIcon className="h-4 w-4" />
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSortChange('name')}
                >
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Discount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                  onClick={() => handleSortChange('validTo')}
                >
                  <div className="flex items-center space-x-1">
                    <span>Expires</span>
                    <CalendarIcon className="h-4 w-4" />
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center space-x-1">
                    <span>Usage</span>
                    <ChartBarIcon className="h-4 w-4" />
                  </div>
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                      <span className="ml-2">Loading coupons...</span>
                    </div>
                  </td>
                </tr>
              ) : currentCoupons.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                    <TagIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <p className="mt-2">No coupons found</p>
                    <p className="text-sm">Create your first coupon to get started</p>
                  </td>
                </tr>
              ) : (
                currentCoupons.map((coupon) => (
                  <tr key={coupon._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <TagIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{coupon.code}</div>
                          {coupon.type === 'percentage' && (
                            <PercentBadgeIcon className="h-4 w-4 text-green-500 inline" />
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{coupon.name}</div>
                        {coupon.description && (
                          <div className="text-sm text-gray-500 truncate max-w-xs">
                            {coupon.description}
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {formatDiscount(coupon)}
                      </div>
                      {coupon.minimumAmount > 0 && (
                        <div className="text-xs text-gray-500">
                          Min: ${coupon.minimumAmount.toFixed(2)}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(coupon)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(coupon.validTo)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="text-sm text-gray-900">
                          {coupon.usedCount || 0}
                          {coupon.usageLimit && ` / ${coupon.usageLimit}`}
                        </div>
                        {coupon.usageLimit && (
                          <div className="ml-2 w-16 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${getUsagePercentage(coupon)}%` }}
                            ></div>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewCoupon(coupon)}
                        className="inline-flex items-center gap-1"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditCoupon(coupon)}
                        className="inline-flex items-center gap-1"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => {
                          setSelectedCoupon(coupon);
                          setShowDeleteModal(true);
                        }}
                        className="inline-flex items-center gap-1"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200">
            <div className="text-sm text-gray-500">
              Showing {((currentPage - 1) * pageSize) + 1} to{' '}
              {Math.min(currentPage * pageSize, totalCoupons)} of {totalCoupons} coupons
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              
              {/* Page numbers */}
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="w-8 h-8"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={showCreateModal || showEditModal}
        onClose={() => {
          setShowCreateModal(false);
          setShowEditModal(false);
          resetForm();
          setSelectedCoupon(null);
        }}
        title={showCreateModal ? 'Create New Coupon' : 'Edit Coupon'}
        size="large"
      >
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
                Coupon Code *
              </label>
              <Input
                id="code"
                name="code"
                value={formData.code}
                onChange={handleFormChange}
                placeholder="e.g., SAVE20"
                className={formErrors.code ? 'border-red-500' : ''}
                style={{ textTransform: 'uppercase' }}
              />
              {formErrors.code && (
                <p className="mt-1 text-sm text-red-600">{formErrors.code}</p>
              )}
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Coupon Name *
              </label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleFormChange}
                placeholder="e.g., Summer Sale 20% Off"
                className={formErrors.name ? 'border-red-500' : ''}
              />
              {formErrors.name && (
                <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              rows={3}
              placeholder="Optional description for internal use"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Discount Configuration */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Discount Type *
              </label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleFormChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount ($)</option>
              </select>
            </div>

            <div>
              <label htmlFor="value" className="block text-sm font-medium text-gray-700 mb-2">
                {formData.type === 'percentage' ? 'Percentage (%)' : 'Amount ($)'} *
              </label>
              <Input
                id="value"
                name="value"
                type="number"
                value={formData.value}
                onChange={handleFormChange}
                placeholder={formData.type === 'percentage' ? '20' : '10.00'}
                min="0"
                max={formData.type === 'percentage' ? '100' : undefined}
                step={formData.type === 'percentage' ? '1' : '0.01'}
                className={formErrors.value ? 'border-red-500' : ''}
              />
              {formErrors.value && (
                <p className="mt-1 text-sm text-red-600">{formErrors.value}</p>
              )}
            </div>

            <div>
              <label htmlFor="minimumAmount" className="block text-sm font-medium text-gray-700 mb-2">
                Minimum Order ($)
              </label>
              <Input
                id="minimumAmount"
                name="minimumAmount"
                type="number"
                value={formData.minimumAmount}
                onChange={handleFormChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={formErrors.minimumAmount ? 'border-red-500' : ''}
              />
              {formErrors.minimumAmount && (
                <p className="mt-1 text-sm text-red-600">{formErrors.minimumAmount}</p>
              )}
            </div>
          </div>

          {formData.type === 'percentage' && (
            <div>
              <label htmlFor="maximumDiscount" className="block text-sm font-medium text-gray-700 mb-2">
                Maximum Discount ($)
              </label>
              <Input
                id="maximumDiscount"
                name="maximumDiscount"
                type="number"
                value={formData.maximumDiscount}
                onChange={handleFormChange}
                placeholder="Optional maximum discount cap"
                min="0"
                step="0.01"
                className={formErrors.maximumDiscount ? 'border-red-500' : ''}
              />
              {formErrors.maximumDiscount && (
                <p className="mt-1 text-sm text-red-600">{formErrors.maximumDiscount}</p>
              )}
            </div>
          )}

          {/* Usage Limits */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="usageLimit" className="block text-sm font-medium text-gray-700 mb-2">
                Total Usage Limit
              </label>
              <Input
                id="usageLimit"
                name="usageLimit"
                type="number"
                value={formData.usageLimit}
                onChange={handleFormChange}
                placeholder="Leave empty for unlimited"
                min="1"
                className={formErrors.usageLimit ? 'border-red-500' : ''}
              />
              {formErrors.usageLimit && (
                <p className="mt-1 text-sm text-red-600">{formErrors.usageLimit}</p>
              )}
            </div>

            <div>
              <label htmlFor="userLimit" className="block text-sm font-medium text-gray-700 mb-2">
                Per User Limit *
              </label>
              <Input
                id="userLimit"
                name="userLimit"
                type="number"
                value={formData.userLimit}
                onChange={handleFormChange}
                placeholder="1"
                min="1"
                className={formErrors.userLimit ? 'border-red-500' : ''}
              />
              {formErrors.userLimit && (
                <p className="mt-1 text-sm text-red-600">{formErrors.userLimit}</p>
              )}
            </div>
          </div>

          {/* Validity Period */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="validFrom" className="block text-sm font-medium text-gray-700 mb-2">
                Valid From
              </label>
              <Input
                id="validFrom"
                name="validFrom"
                type="date"
                value={formData.validFrom}
                onChange={handleFormChange}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label htmlFor="validTo" className="block text-sm font-medium text-gray-700 mb-2">
                Valid Until *
              </label>
              <Input
                id="validTo"
                name="validTo"
                type="date"
                value={formData.validTo}
                onChange={handleFormChange}
                min={formData.validFrom || new Date().toISOString().split('T')[0]}
                className={formErrors.validTo ? 'border-red-500' : ''}
              />
              {formErrors.validTo && (
                <p className="mt-1 text-sm text-red-600">{formErrors.validTo}</p>
              )}
            </div>
          </div>

          {/* Status */}
          <div className="flex items-center">
            <input
              id="isActive"
              name="isActive"
              type="checkbox"
              checked={formData.isActive}
              onChange={handleFormChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="isActive" className="ml-2 block text-sm text-gray-700">
              Active (coupon can be used immediately if within validity period)
            </label>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={() => {
              setShowCreateModal(false);
              setShowEditModal(false);
              resetForm();
              setSelectedCoupon(null);
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={showCreateModal ? handleCreateCoupon : handleUpdateCoupon}
            disabled={loading}
            className="flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                {showCreateModal ? 'Creating...' : 'Updating...'}
              </>
            ) : (
              <>
                <CheckIcon className="h-4 w-4" />
                {showCreateModal ? 'Create Coupon' : 'Update Coupon'}
              </>
            )}
          </Button>
        </div>
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={showViewModal}
        onClose={() => {
          setShowViewModal(false);
          setSelectedCoupon(null);
        }}
        title="Coupon Details"
        size="large"
      >
        {selectedCoupon && (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <TagIcon className="h-5 w-5 text-blue-500" />
                  {selectedCoupon.code}
                </h3>
                <p className="text-gray-600">{selectedCoupon.name}</p>
                {selectedCoupon.description && (
                  <p className="text-sm text-gray-500 mt-1">{selectedCoupon.description}</p>
                )}
              </div>
              {getStatusBadge(selectedCoupon)}
            </div>

            {/* Discount Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <PercentBadgeIcon className="h-5 w-5 text-blue-500" />
                  <span className="text-sm font-medium text-blue-700">Discount</span>
                </div>
                <p className="text-xl font-bold text-blue-900 mt-1">
                  {formatDiscount(selectedCoupon)}
                </p>
              </div>

              {selectedCoupon.minimumAmount > 0 && (
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-green-700">Min Order</span>
                  </div>
                  <p className="text-xl font-bold text-green-900 mt-1">
                    ${selectedCoupon.minimumAmount.toFixed(2)}
                  </p>
                </div>
              )}

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <UsersIcon className="h-5 w-5 text-purple-500" />
                  <span className="text-sm font-medium text-purple-700">Usage</span>
                </div>
                <p className="text-xl font-bold text-purple-900 mt-1">
                  {selectedCoupon.usedCount || 0}
                  {selectedCoupon.usageLimit && ` / ${selectedCoupon.usageLimit}`}
                </p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-5 w-5 text-orange-500" />
                  <span className="text-sm font-medium text-orange-700">Expires</span>
                </div>
                <p className="text-lg font-bold text-orange-900 mt-1">
                  {formatDate(selectedCoupon.validTo)}
                </p>
              </div>
            </div>

            {/* Additional Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Configuration</h4>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Type:</dt>
                    <dd className="text-sm text-gray-900 capitalize">{selectedCoupon.type}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Per User Limit:</dt>
                    <dd className="text-sm text-gray-900">{selectedCoupon.userLimit}</dd>
                  </div>
                  {selectedCoupon.maximumDiscount && (
                    <div className="flex justify-between">
                      <dt className="text-sm text-gray-500">Max Discount:</dt>
                      <dd className="text-sm text-gray-900">${selectedCoupon.maximumDiscount.toFixed(2)}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">Validity Period</h4>
                <dl className="space-y-2">
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Start Date:</dt>
                    <dd className="text-sm text-gray-900">
                      {selectedCoupon.validFrom ? formatDate(selectedCoupon.validFrom) : 'Immediate'}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">End Date:</dt>
                    <dd className="text-sm text-gray-900">{formatDate(selectedCoupon.validTo)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sm text-gray-500">Created:</dt>
                    <dd className="text-sm text-gray-900">{formatDate(selectedCoupon.createdAt)}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Usage Progress */}
            {selectedCoupon.usageLimit && (
              <div>
                <h4 className="font-medium text-gray-900 mb-3">Usage Progress</h4>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-blue-600 h-3 rounded-full flex items-center justify-center"
                    style={{ width: `${getUsagePercentage(selectedCoupon)}%` }}
                  >
                    <span className="text-xs text-white font-medium">
                      {getUsagePercentage(selectedCoupon)}%
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {selectedCoupon.usedCount} of {selectedCoupon.usageLimit} uses
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => {
          setShowDeleteModal(false);
          setSelectedCoupon(null);
        }}
        title="Delete Coupon"
      >
        {selectedCoupon && (
          <div className="space-y-4">
            <div className="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full">
              <TrashIcon className="w-6 h-6 text-red-600" />
            </div>
            
            <div className="text-center">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Delete "{selectedCoupon.code}"?
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                This action cannot be undone. The coupon will be permanently deleted.
              </p>
              
              {selectedCoupon.usedCount > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <p className="text-sm text-yellow-800">
                    <strong>Warning:</strong> This coupon has been used {selectedCoupon.usedCount} times.
                    Deleting it may affect order history and reporting.
                  </p>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-4 pt-4 border-t border-gray-200">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedCoupon(null);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                onClick={handleDeleteCoupon}
                disabled={loading}
                className="flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Deleting...
                  </>
                ) : (
                  <>
                    <TrashIcon className="h-4 w-4" />
                    Delete Coupon
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CouponsManagement;