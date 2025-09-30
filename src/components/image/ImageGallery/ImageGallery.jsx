import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Grid,
  List,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Download,
  Eye,
  Copy,
  Heart,
  Share2,
  Tag,
  Calendar,
  FileText,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  X,
  Plus
} from 'lucide-react';
import Button from '../../ui/Button';
import Input from '../../ui/Input';
import Modal from '../../ui/Modal';
import Badge from '../../ui/Badge';
import LoadingSpinner from '../../ui/LoadingSpinner';
import Alert from '../../ui/Alert';
import theme from '../../../styles/theme';
import {
  deleteImage,
  updateImageMetadata,
  bulkDeleteImages,
  bulkUpdateMetadata,
  selectImage,
  deselectImage,
  selectAllImages,
  clearSelection,
  toggleImageSelection,
  setCurrentImage,
  clearCurrentImage,
  setViewMode,
  setSortBy,
  setFilterBy,
  setShowGalleryModal,
  setShowImageEditor,
  getStorageUsage
} from '../../../store/slices/imageUploadSlice';

const ImageGallery = ({ 
  images = [], 
  selectable = true, 
  onImageSelect, 
  showModal = true,
  className = '' 
}) => {
  const dispatch = useDispatch();
  const {
    selectedImages,
    currentImage,
    editingImage,
    viewMode,
    sortBy,
    filterBy,
    showGalleryModal,
    showImageEditor,
    storageUsage,
    bulkOperations
  } = useSelector((state) => state.imageUpload);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showBulkActions, setShowBulkActions] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [imageToDelete, setImageToDelete] = useState(null);
  const [editingMetadata, setEditingMetadata] = useState({});
  
  // Filter and sort images
  const filteredAndSortedImages = useMemo(() => {
    let filtered = [...images];
    
    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(image =>
        image.filename?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.alt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        image.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }
    
    // Apply type filter
    if (filterBy !== 'all') {
      filtered = filtered.filter(image => {
        switch (filterBy) {
          case 'images':
            return image.type?.startsWith('image/');
          case 'thumbnails':
            return image.isThumbnail;
          default:
            return true;
        }
      });
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'oldest':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'name':
          return a.filename?.localeCompare(b.filename) || 0;
        case 'size':
          return (b.size || 0) - (a.size || 0);
        default:
          return 0;
      }
    });
    
    return filtered;
  }, [images, searchQuery, filterBy, sortBy]);
  
  // Load storage usage on mount
  useEffect(() => {
    dispatch(getStorageUsage());
  }, [dispatch]);
  
  // Handle image selection
  const handleImageClick = (image) => {
    if (selectable) {
      dispatch(toggleImageSelection(image.id));
      onImageSelect?.(image);
    } else {
      dispatch(setCurrentImage(image));
      dispatch(setShowImageEditor(true));
    }
  };
  
  // Handle image deletion
  const handleDeleteImage = (image) => {
    setImageToDelete(image);
    setShowDeleteConfirm(true);
  };
  
  const confirmDelete = () => {
    if (imageToDelete) {
      dispatch(deleteImage(imageToDelete.id));
      setImageToDelete(null);
      setShowDeleteConfirm(false);
    }
  };
  
  // Handle bulk deletion
  const handleBulkDelete = () => {
    if (selectedImages.length > 0) {
      dispatch(bulkDeleteImages(selectedImages));
      setShowBulkActions(false);
    }
  };
  
  // Handle edit metadata
  const handleEditMetadata = (image) => {
    setEditingMetadata({
      id: image.id,
      filename: image.filename || '',
      alt: image.alt || '',
      title: image.title || '',
      description: image.description || '',
      tags: image.tags?.join(', ') || ''
    });
    dispatch(setCurrentImage(image));
    dispatch(setShowImageEditor(true));
  };
  
  // Save metadata
  const handleSaveMetadata = () => {
    if (editingMetadata.id) {
      const metadata = {
        filename: editingMetadata.filename,
        alt: editingMetadata.alt,
        title: editingMetadata.title,
        description: editingMetadata.description,
        tags: editingMetadata.tags.split(',').map(tag => tag.trim()).filter(Boolean)
      };
      
      dispatch(updateImageMetadata({ imageId: editingMetadata.id, metadata }));
      setEditingMetadata({});
      dispatch(setShowImageEditor(false));
    }
  };
  
  // Copy image URL
  const copyImageUrl = (image) => {
    navigator.clipboard.writeText(image.url);
    // Show toast notification
  };
  
  // Download image
  const downloadImage = (image) => {
    const link = document.createElement('a');
    link.href = image.url;
    link.download = image.filename || 'image';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };
  
  // Render image item
  const renderImageItem = (image) => {
    const isSelected = selectedImages.includes(image.id);
    
    if (viewMode === 'list') {
      return (
        <div
          key={image.id}
          className={`flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer transition-all ${
            isSelected 
              ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20' 
              : 'hover:border-gray-300 dark:hover:border-gray-600'
          }`}
          onClick={() => handleImageClick(image)}
        >
          {/* Checkbox */}
          {selectable && (
            <div className="mr-4">
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => {}}
                className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
              />
            </div>
          )}
          
          {/* Thumbnail */}
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
            {image.thumbnailUrl ? (
              <img
                src={image.thumbnailUrl}
                alt={image.alt || image.filename}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
            )}
          </div>
          
          {/* Info */}
          <div className="flex-1 ml-4 min-w-0">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {image.filename || 'Untitled'}
              </h3>
              <div className="flex items-center space-x-2">
                {image.tags?.map((tag, index) => (
                  <Badge key={index} variant="secondary" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500 dark:text-gray-400">
              <span>{formatFileSize(image.size)}</span>
              <span>{image.width}×{image.height}</span>
              <span>{formatDate(image.createdAt)}</span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="ml-4 flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleEditMetadata(image);
              }}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                copyImageUrl(image);
              }}
            >
              <Copy className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                downloadImage(image);
              }}
            >
              <Download className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                handleDeleteImage(image);
              }}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      );
    }
    
    // Grid view
    return (
      <div
        key={image.id}
        className={`relative group cursor-pointer transition-all ${
          isSelected 
            ? 'ring-2 ring-teal-500 ring-offset-2 dark:ring-offset-gray-900' 
            : ''
        }`}
        onClick={() => handleImageClick(image)}
      >
        {/* Checkbox */}
        {selectable && (
          <div className="absolute top-2 left-2 z-10">
            <input
              type="checkbox"
              checked={isSelected}
              onChange={() => {}}
              className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
            />
          </div>
        )}
        
        {/* Image */}
        <div className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
          {image.thumbnailUrl || image.url ? (
            <img
              src={image.thumbnailUrl || image.url}
              alt={image.alt || image.filename}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <ImageIcon className="w-8 h-8 text-gray-400" />
            </div>
          )}
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditMetadata(image);
                }}
                className="text-white hover:bg-white hover:bg-opacity-20"
              >
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  copyImageUrl(image);
                }}
                className="text-white hover:bg-white hover:bg-opacity-20"
              >
                <Copy className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  downloadImage(image);
                }}
                className="text-white hover:bg-white hover:bg-opacity-20"
              >
                <Download className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteImage(image);
                }}
                className="text-red-400 hover:bg-red-500 hover:bg-opacity-20"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
        
        {/* Info */}
        <div className="mt-2">
          <h3 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
            {image.filename || 'Untitled'}
          </h3>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {formatFileSize(image.size)}
            </span>
            {image.tags?.length > 0 && (
              <Badge variant="secondary" size="sm">
                {image.tags.length} tag{image.tags.length !== 1 ? 's' : ''}
              </Badge>
            )}
          </div>
        </div>
      </div>
    );
  };
  
  const galleryContent = (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Image Gallery
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {filteredAndSortedImages.length} of {images.length} images
          </p>
        </div>
        
        {/* Storage Usage */}
        {storageUsage.total > 0 && (
          <div className="text-right">
            <div className="text-sm text-gray-900 dark:text-gray-100">
              {formatFileSize(storageUsage.used)} / {formatFileSize(storageUsage.total)}
            </div>
            <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-1">
              <div
                className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full"
                style={{ width: `${(storageUsage.used / storageUsage.total) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>
      
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Search images..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Filters */}
          <select
            value={filterBy}
            onChange={(e) => dispatch(setFilterBy(e.target.value))}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="all">All Files</option>
            <option value="images">Images Only</option>
            <option value="thumbnails">Thumbnails</option>
          </select>
          
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Name</option>
            <option value="size">File Size</option>
          </select>
          
          {/* View Mode */}
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => dispatch(setViewMode('grid'))}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => dispatch(setViewMode('list'))}
              className={`p-2 rounded-md transition-colors ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Bulk Actions */}
      {selectable && selectedImages.length > 0 && (
        <div className="flex items-center justify-between p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg border border-teal-200 dark:border-teal-800">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-teal-900 dark:text-teal-100">
              {selectedImages.length} selected
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => dispatch(clearSelection())}
            >
              Clear Selection
            </Button>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setShowBulkActions(true)}
            >
              Bulk Edit
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleBulkDelete}
              disabled={bulkOperations.isDeleting}
            >
              {bulkOperations.isDeleting && <LoadingSpinner size="sm" className="mr-2" />}
              Delete Selected
            </Button>
          </div>
        </div>
      )}
      
      {/* Images Grid/List */}
      {filteredAndSortedImages.length === 0 ? (
        <div className="text-center py-12">
          <ImageIcon className="mx-auto w-16 h-16 text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            No images found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {searchQuery ? 'Try adjusting your search terms' : 'Upload some images to get started'}
          </p>
        </div>
      ) : (
        <div className={
          viewMode === 'grid'
            ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4'
            : 'space-y-3'
        }>
          {filteredAndSortedImages.map(renderImageItem)}
        </div>
      )}
    </div>
  );
  
  return (
    <>
      {showModal ? (
        <Modal
          isOpen={showGalleryModal}
          onClose={() => dispatch(setShowGalleryModal(false))}
          title="Image Gallery"
          size="full"
        >
          {galleryContent}
        </Modal>
      ) : (
        galleryContent
      )}
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        title="Delete Image"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-700 dark:text-gray-300">
            Are you sure you want to delete "{imageToDelete?.filename || 'this image'}"? 
            This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={confirmDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
      
      {/* Image Editor Modal */}
      <Modal
        isOpen={showImageEditor}
        onClose={() => {
          dispatch(setShowImageEditor(false));
          setEditingMetadata({});
        }}
        title="Edit Image Details"
        size="md"
      >
        <div className="space-y-6">
          {/* Image Preview */}
          {currentImage && (
            <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
              <img
                src={currentImage.url}
                alt={currentImage.alt || currentImage.filename}
                className="w-full h-full object-contain"
              />
            </div>
          )}
          
          {/* Metadata Form */}
          <div className="space-y-4">
            <Input
              label="Filename"
              value={editingMetadata.filename || ''}
              onChange={(e) => setEditingMetadata(prev => ({ ...prev, filename: e.target.value }))}
              placeholder="Enter filename..."
            />
            
            <Input
              label="Alt Text"
              value={editingMetadata.alt || ''}
              onChange={(e) => setEditingMetadata(prev => ({ ...prev, alt: e.target.value }))}
              placeholder="Describe the image..."
            />
            
            <Input
              label="Title"
              value={editingMetadata.title || ''}
              onChange={(e) => setEditingMetadata(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter title..."
            />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={editingMetadata.description || ''}
                onChange={(e) => setEditingMetadata(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter description..."
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
            </div>
            
            <Input
              label="Tags"
              value={editingMetadata.tags || ''}
              onChange={(e) => setEditingMetadata(prev => ({ ...prev, tags: e.target.value }))}
              placeholder="Enter tags separated by commas..."
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            <Button
              variant="secondary"
              onClick={() => {
                dispatch(setShowImageEditor(false));
                setEditingMetadata({});
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSaveMetadata}
              disabled={editingImage}
            >
              {editingImage && <LoadingSpinner size="sm" className="mr-2" />}
              Save Changes
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ImageGallery;