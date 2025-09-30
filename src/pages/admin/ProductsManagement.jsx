import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchProducts, 
  deleteProduct, 
  updateProduct,
  createProduct,
  fetchCategories
} from '../../store/slices/adminSlice';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import Modal from '../../components/ui/Modal';
import Alert from '../../components/ui/Alert';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import { ImageManager } from '../../components/image';
import { Image, Edit, Trash2, Eye } from 'lucide-react';

const ProductsManagement = () => {
  const dispatch = useDispatch();
  const { products, loading, totalPages, currentPage, categories } = useSelector(state => ({
    products: state.admin.products,
    loading: state.admin.productsLoading,
    totalPages: state.admin.productsTotalPages,
    currentPage: state.admin.productsCurrentPage,
    categories: state.admin.categories
  }));


  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showImageManager, setShowImageManager] = useState(false);
  const [editingProductImages, setEditingProductImages] = useState(null);
  const [page, setPage] = useState(1);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    originalPrice: '',
    price: '',
    category: '',
    stock: {
      quantity: 0,
      trackQuantity: true,
      lowStockThreshold: 10
    },
    images: [],
    isActive: true
  });
  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    dispatch(fetchProducts({
      page: page - 1, // Convert to 0-based pagination for backend
      search: searchQuery,
      category: selectedCategory,
      status: selectedStatus
    }));
  }, [dispatch, page, searchQuery, selectedCategory, selectedStatus]);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleDeleteProduct = (product) => {
    setSelectedProduct(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedProduct) return;
    
    try {
      await dispatch(deleteProduct(selectedProduct._id)).unwrap();
      setShowDeleteModal(false);
      setSelectedProduct(null);
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  const handleStatusToggle = async (productId, currentStatus) => {
    try {
      await dispatch(updateProduct({
        productId,
        status: currentStatus === 'active' ? 'inactive' : 'active'
      })).unwrap();
    } catch (error) {
      console.error('Failed to update product status:', error);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'secondary';
      case 'out_of_stock':
        return 'error';
      default:
        return 'secondary';
    }
  };

  const getStockBadgeVariant = (stock, minStock = 10) => {
    if (stock === 0) return 'error';
    if (stock <= minStock) return 'warning';
    return 'success';
  };

  const handleManageImages = (product) => {
    setEditingProductImages(product);
    setShowImageManager(true);
  };

  const handleImageUploadComplete = (uploadedImages) => {
    console.log('Images uploaded:', uploadedImages);
    // Update product with new images
    // This would typically involve updating the product in the backend
  };

  const handleImageSelect = (selectedImages) => {
    console.log('Images selected:', selectedImages);
    // Handle image selection for product
  };

  const handleCreateProduct = () => {
    setShowCreateModal(true);
  };

  const handleCloseCreateModal = () => {
    setShowCreateModal(false);
    setFormData({
      name: '',
      description: '',
      originalPrice: '',
      price: '',
      category: '',
      sku: '',
      stock: {
        quantity: 0,
        trackQuantity: true,
        lowStockThreshold: 10
      },
      images: [],
      isActive: true
    });
    setFormErrors({});
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const errors = {};
    
    if (!formData.name.trim()) {
      errors.name = 'Product name is required';
    }
    
    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    }
    
    if (!formData.price || parseFloat(formData.price) <= 0) {
      errors.price = 'Valid selling price is required';
    }
    
    if (formData.originalPrice && formData.price && parseFloat(formData.price) > parseFloat(formData.originalPrice)) {
      errors.price = 'Selling price cannot be higher than original price';
    }
    
    if (!formData.category) {
      errors.category = 'Category is required';
    }
    
    if (!formData.stock?.quantity || parseInt(formData.stock.quantity) < 0) {
      errors.stock = 'Valid stock quantity is required';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    try {
      // Prepare images in the correct format
      let formattedImages = [];
      
      if (formData.images && formData.images.length > 0) {
        formattedImages = formData.images
          .filter(img => img && (typeof img === 'string' ? img.trim() : img.url && img.url.trim()))
          .map((img, index) => ({
            url: typeof img === 'string' ? img.trim() : img.url.trim(),
            alt: typeof img === 'string' ? formData.name : (img.alt || formData.name),
            isPrimary: index === 0
          }));
      }
      
      // If no valid images, add a placeholder
      if (formattedImages.length === 0) {
        formattedImages = [{
          url: 'https://via.placeholder.com/300x300?text=No+Image',
          alt: formData.name || 'Product Image',
          isPrimary: true
        }];
      }

      await dispatch(createProduct({
        ...formData,
        comparePrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
        price: parseFloat(formData.price),
        stock: {
          quantity: parseInt(formData.stock.quantity),
          trackQuantity: formData.stock.trackQuantity,
          lowStockThreshold: parseInt(formData.stock.lowStockThreshold)
        },
        images: formattedImages
      })).unwrap();
      
      handleCloseCreateModal();
      
      // Refresh products list
      dispatch(fetchProducts({
        page: page - 1, // Convert to 0-based pagination
        search: searchQuery,
        category: selectedCategory,
        status: selectedStatus
      }));
    } catch (error) {
      console.error('Failed to create product:', error);
    }
  };

  if (loading && !products?.length) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-2 text-gray-600 dark:text-gray-400">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products Management</h1>
          <p className="text-gray-600">Manage your product inventory</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Button variant="outline" size="sm">
            Export Products
          </Button>
          <Button variant="primary" size="sm" onClick={handleCreateProduct}>
            Add New Product
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">All Categories</option>
            <option value="engine">Engine Parts</option>
            <option value="brake">Brake Parts</option>
            <option value="suspension">Suspension</option>
            <option value="electrical">Electrical</option>
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="out_of_stock">Out of Stock</option>
          </select>
          <Button onClick={() => {
            setSearchQuery('');
            setSelectedCategory('');
            setSelectedStatus('');
          }}>
            Clear Filters
          </Button>
        </div>
      </Card>

      {/* Products Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {products?.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-12 w-12 flex-shrink-0">
                        <img
                          className="h-12 w-12 rounded-lg object-cover"
                          src={product.images?.[0] || '/api/placeholder/48/48'}
                          alt={product.name}
                        />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.brand}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {product.category?.name || 'Uncategorized'}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      ₹{product.price?.toLocaleString()}
                    </div>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <div className="text-sm text-gray-500 line-through">
                        ₹{product.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getStockBadgeVariant(product.stock?.quantity || 0, product.stock?.lowStockThreshold || 10)}>
                      {product.stock?.quantity || 0} units
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Badge variant={getStatusBadgeVariant(product.status)}>
                      {product.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <Button
                        onClick={() => handleManageImages(product)}
                        variant="ghost"
                        size="sm"
                        className="text-blue-600 hover:text-blue-900"
                        title="Manage Images"
                      >
                        <Image className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => {/* Handle edit */}}
                        variant="ghost"
                        size="sm"
                        className="text-indigo-600 hover:text-indigo-900"
                        title="Edit Product"
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleStatusToggle(product._id, product.status)}
                        variant="ghost"
                        size="sm"
                        className={product.status === 'active' 
                          ? "text-orange-600 hover:text-orange-900" 
                          : "text-green-600 hover:text-green-900"
                        }
                        title={product.status === 'active' ? 'Deactivate' : 'Activate'}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteProduct(product)}
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-900"
                        title="Delete Product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 border-t border-gray-200 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between">
                <Button
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                  variant="outline"
                  size="sm"
                >
                  Previous
                </Button>
                <div className="flex items-center space-x-2">
                  {[...Array(totalPages)].map((_, index) => (
                    <Button
                      key={index + 1}
                      onClick={() => setPage(index + 1)}
                      variant={page === index + 1 ? "primary" : "ghost"}
                      size="sm"
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>
                <Button
                  onClick={() => setPage(page + 1)}
                  disabled={page === totalPages}
                  variant="outline"
                  size="sm"
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Product"
      >
        <div className="space-y-4">
          <Alert type="error">
            Are you sure you want to delete this product? This action cannot be undone.
          </Alert>
          
          {selectedProduct && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <img
                  src={selectedProduct.images?.[0] || '/api/placeholder/48/48'}
                  alt={selectedProduct.name}
                  className="h-12 w-12 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{selectedProduct.name}</h4>
                  <p className="text-sm text-gray-600">{selectedProduct.brand}</p>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              onClick={() => setShowDeleteModal(false)}
              variant="ghost"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDelete}
              variant="error"
            >
              Delete Product
            </Button>
          </div>
        </div>
      </Modal>

      {/* Image Management Modal */}
      <Modal
        isOpen={showImageManager}
        onClose={() => {
          setShowImageManager(false);
          setEditingProductImages(null);
        }}
        title={`Manage Images - ${editingProductImages?.name || 'Product'}`}
        size="full"
      >
        <div className="space-y-6">
          {editingProductImages && (
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <img
                src={editingProductImages.images?.[0] || '/api/placeholder/64/64'}
                alt={editingProductImages.name}
                className="h-16 w-16 rounded-lg object-cover"
              />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {editingProductImages.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {editingProductImages.brand} • {editingProductImages.category?.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Current images: {editingProductImages.images?.length || 0}
                </p>
              </div>
            </div>
          )}
          
          <ImageManager
            mode="full"
            maxFiles={10}
            acceptedTypes={['image/jpeg', 'image/png', 'image/webp']}
            maxFileSize={5 * 1024 * 1024} // 5MB
            onImageSelect={handleImageSelect}
            onUploadComplete={handleImageUploadComplete}
            className="h-full"
          />
        </div>
      </Modal>

      {/* Create Product Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={handleCloseCreateModal}
        title="Create New Product"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Product Name *
              </label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                error={formErrors.name}
                placeholder="Enter product name"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                  formErrors.category ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                }`}
              >
                <option value="">Select Category</option>
                {categories?.map(category => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {formErrors.category && (
                <p className="mt-1 text-sm text-red-600">{formErrors.category}</p>
              )}
            </div>


          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={4}
              className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
                formErrors.description ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              }`}
              placeholder="Enter product description"
            />
            {formErrors.description && (
              <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Product Images *
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                setFormData(prev => ({
                  ...prev,
                  images: files
                }));
              }}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <p className="mt-1 text-sm text-gray-500">Upload product images (multiple files allowed)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Original Price *
              </label>
              <Input
                type="number"
                name="originalPrice"
                value={formData.originalPrice}
                onChange={handleInputChange}
                error={formErrors.originalPrice}
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Selling Price *
              </label>
              <Input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                error={formErrors.price}
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Stock Quantity *
              </label>
              <Input
                type="number"
                name="stock.quantity"
                value={formData.stock.quantity}
                onChange={(e) => {
                  setFormData(prev => ({
                    ...prev,
                    stock: {
                      ...prev.stock,
                      quantity: parseInt(e.target.value) || 0
                    }
                  }));
                }}
                error={formErrors.stock}
                placeholder="0"
                min="0"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleInputChange}
                className="mr-2"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Active Product
              </span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-600">
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseCreateModal}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              Create Product
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProductsManagement;