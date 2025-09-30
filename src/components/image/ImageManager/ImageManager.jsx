import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Upload, Image, Settings, BarChart3, Trash2, RefreshCw } from 'lucide-react';
import Button from '../../ui/Button';
import Card from '../../ui/Card';
import Badge from '../../ui/Badge';
import ImageUploader from '../ImageUploader/ImageUploader';
import ImageGallery from '../ImageGallery/ImageGallery';
import {
  setShowUploadModal,
  setShowGalleryModal,
  getStorageUsage,
  bulkDeleteImages,
  clearSelection
} from '../../../store/slices/imageUploadSlice';

const ImageManager = ({ 
  mode = 'full', // 'full' | 'upload-only' | 'gallery-only'
  maxFiles = 10,
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  maxFileSize = 5 * 1024 * 1024,
  onImageSelect,
  onUploadComplete,
  className = ''
}) => {
  const dispatch = useDispatch();
  const {
    images,
    selectedImages,
    uploads,
    storageUsage,
    bulkOperations
  } = useSelector((state) => state.imageUpload);
  
  const [activeTab, setActiveTab] = useState('gallery');
  const [refreshing, setRefreshing] = useState(false);
  
  // Load data on mount
  useEffect(() => {
    dispatch(getStorageUsage());
  }, [dispatch]);
  
  // Handle refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await dispatch(getStorageUsage());
      // Could also refresh images list here
    } finally {
      setRefreshing(false);
    }
  };
  
  // Format file size
  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  // Get storage usage percentage
  const getStoragePercentage = () => {
    if (!storageUsage.total) return 0;
    return Math.round((storageUsage.used / storageUsage.total) * 100);
  };
  
  // Get storage color based on usage
  const getStorageColor = () => {
    const percentage = getStoragePercentage();
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };
  
  if (mode === 'upload-only') {
    return (
      <div className={className}>
        <ImageUploader
          maxFiles={maxFiles}
          acceptedTypes={acceptedTypes}
          maxFileSize={maxFileSize}
          onUploadComplete={onUploadComplete}
          showModal={false}
        />
      </div>
    );
  }
  
  if (mode === 'gallery-only') {
    return (
      <div className={className}>
        <ImageGallery
          images={images}
          onImageSelect={onImageSelect}
          showModal={false}
        />
      </div>
    );
  }
  
  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Images */}
        <Card className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
              <Image className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="ml-3">
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {images.length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Images
              </p>
            </div>
          </div>
        </Card>
        
        {/* Storage Used */}
        <Card className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
              <BarChart3 className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div className="ml-3">
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {formatFileSize(storageUsage.used)}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Storage Used
              </p>
            </div>
          </div>
        </Card>
        
        {/* Storage Limit */}
        <Card className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Settings className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="ml-3">
              <p className={`text-2xl font-semibold ${getStorageColor()}`}>
                {getStoragePercentage()}%
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Storage Usage
              </p>
            </div>
          </div>
        </Card>
        
        {/* Selected Count */}
        <Card className="p-4">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
              <Trash2 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div className="ml-3">
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {selectedImages.length}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Selected
              </p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Storage Usage Bar */}
      {storageUsage.total > 0 && (
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Storage Usage
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {formatFileSize(storageUsage.used)} / {formatFileSize(storageUsage.total)}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${
                getStoragePercentage() >= 90
                  ? 'bg-gradient-to-r from-red-500 to-red-600'
                  : getStoragePercentage() >= 75
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600'
                  : 'bg-gradient-to-r from-green-500 to-green-600'
              }`}
              style={{ width: `${getStoragePercentage()}%` }}
            />
          </div>
          {getStoragePercentage() >= 90 && (
            <p className="text-sm text-red-600 dark:text-red-400 mt-2">
              Warning: Storage almost full. Consider deleting unused images.
            </p>
          )}
        </Card>
      )}
      
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Tab Navigation */}
          <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('gallery')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'gallery'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <Image className="w-4 h-4 inline-block mr-2" />
              Gallery
            </button>
            <button
              onClick={() => setActiveTab('upload')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'upload'
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
              }`}
            >
              <Upload className="w-4 h-4 inline-block mr-2" />
              Upload
            </button>
          </div>
          
          {/* Upload Status */}
          {(uploads.single.isUploading || uploads.multiple.isUploading) && (
            <Badge variant="primary" className="animate-pulse">
              {uploads.single.isUploading ? 'Uploading...' : `Uploading ${Object.keys(uploads.multiple.progress).length} files...`}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Bulk Actions */}
          {selectedImages.length > 0 && (
            <>
              <Badge variant="secondary">
                {selectedImages.length} selected
              </Badge>
              <Button
                variant="danger"
                size="sm"
                onClick={() => dispatch(bulkDeleteImages(selectedImages))}
                disabled={bulkOperations.isDeleting}
              >
                Delete Selected
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => dispatch(clearSelection())}
              >
                Clear Selection
              </Button>
            </>
          )}
          
          {/* Quick Upload Button */}
          {activeTab === 'gallery' && (
            <Button
              onClick={() => dispatch(setShowUploadModal(true))}
              disabled={uploads.single.isUploading || uploads.multiple.isUploading}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Images
            </Button>
          )}
          
          {/* Refresh Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>
      
      {/* Content */}
      {activeTab === 'gallery' ? (
        <ImageGallery
          images={images}
          onImageSelect={onImageSelect}
          showModal={false}
        />
      ) : (
        <Card className="p-6">
          <ImageUploader
            maxFiles={maxFiles}
            acceptedTypes={acceptedTypes}
            maxFileSize={maxFileSize}
            onUploadComplete={(result) => {
              onUploadComplete?.(result);
              setActiveTab('gallery'); // Switch to gallery after upload
            }}
            showModal={false}
          />
        </Card>
      )}
      
      {/* Modals */}
      <ImageUploader
        maxFiles={maxFiles}
        acceptedTypes={acceptedTypes}
        maxFileSize={maxFileSize}
        onUploadComplete={onUploadComplete}
      />
      
      <ImageGallery
        images={images}
        onImageSelect={onImageSelect}
      />
    </div>
  );
};

export default ImageManager;