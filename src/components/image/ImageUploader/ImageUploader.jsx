import React, { useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, Upload, Camera, Link, File, Image as ImageIcon, AlertCircle, CheckCircle } from 'lucide-react';
import Button from '../../ui/Button';
import Modal from '../../ui/Modal';
import Input from '../../ui/Input';
import LoadingSpinner from '../../ui/LoadingSpinner';
import Alert from '../../ui/Alert';
import theme from '../../../styles/theme';
import {
  uploadSingleImage,
  uploadMultipleImages,
  setShowUploadModal,
  setUploadMethod,
  setIsDragOver,
  setValidationErrors,
  clearValidationErrors,
  resetUploadStates
} from '../../../store/slices/imageUploadSlice';

const ImageUploader = ({ 
  onUploadComplete, 
  maxFiles = 10, 
  acceptedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
  maxFileSize = 5 * 1024 * 1024, // 5MB
  showModal = true
}) => {
  const dispatch = useDispatch();
  const {
    showUploadModal,
    uploadMethod,
    uploads,
    isDragOver,
    validationErrors
  } = useSelector((state) => state.imageUpload);
  
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadUrl, setUploadUrl] = useState('');
  const fileInputRef = useRef(null);
  const urlInputRef = useRef(null);
  
  // Validation
  const validateFiles = useCallback((files) => {
    const errors = [];
    const validFiles = [];
    
    Array.from(files).forEach((file, index) => {
      // Check file type
      if (!acceptedTypes.includes(file.type)) {
        errors.push(`File ${index + 1}: Invalid file type. Accepted types: ${acceptedTypes.join(', ')}`);
        return;
      }
      
      // Check file size
      if (file.size > maxFileSize) {
        errors.push(`File ${index + 1}: File too large. Maximum size: ${(maxFileSize / 1024 / 1024).toFixed(1)}MB`);
        return;
      }
      
      validFiles.push(file);
    });
    
    // Check number of files
    if (validFiles.length > maxFiles) {
      errors.push(`Too many files selected. Maximum: ${maxFiles}`);
      return { validFiles: validFiles.slice(0, maxFiles), errors };
    }
    
    return { validFiles, errors };
  }, [acceptedTypes, maxFileSize, maxFiles]);
  
  // Handle file selection
  const handleFileSelect = useCallback((files) => {
    const { validFiles, errors } = validateFiles(files);
    
    if (errors.length > 0) {
      dispatch(setValidationErrors(errors));
      return;
    }
    
    dispatch(clearValidationErrors());
    setSelectedFiles(validFiles);
  }, [dispatch, validateFiles]);
  
  // Handle file input change
  const handleFileInputChange = (e) => {
    if (e.target.files?.length > 0) {
      handleFileSelect(e.target.files);
    }
  };
  
  // Handle drag events
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setIsDragOver(true));
  }, [dispatch]);
  
  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setIsDragOver(false));
  }, [dispatch]);
  
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);
  
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setIsDragOver(false));
    
    const files = e.dataTransfer.files;
    if (files?.length > 0) {
      handleFileSelect(files);
    }
  }, [dispatch, handleFileSelect]);
  
  // Handle upload
  const handleUpload = async () => {
    if (uploadMethod === 'single' && selectedFiles.length === 1) {
      const result = await dispatch(uploadSingleImage({ 
        file: selectedFiles[0],
        options: {
          generateThumbnail: true,
          quality: 0.8
        }
      }));
      
      if (result.type.includes('fulfilled')) {
        onUploadComplete?.(result.payload);
        handleClose();
      }
    } else if (uploadMethod === 'multiple' && selectedFiles.length > 0) {
      const result = await dispatch(uploadMultipleImages({ 
        files: selectedFiles,
        options: {
          generateThumbnails: true,
          quality: 0.8,
          parallel: true
        }
      }));
      
      if (result.type.includes('fulfilled')) {
        onUploadComplete?.(result.payload.results);
        handleClose();
      }
    }
  };
  
  // Handle URL upload
  const handleUrlUpload = () => {
    // This would implement URL-based upload
    console.log('URL upload:', uploadUrl);
  };
  
  // Handle close
  const handleClose = () => {
    dispatch(setShowUploadModal(false));
    setSelectedFiles([]);
    setUploadUrl('');
    dispatch(clearValidationErrors());
    dispatch(resetUploadStates());
  };
  
  // Get upload button text
  const getUploadButtonText = () => {
    if (uploads.single.isUploading) return 'Uploading...';
    if (uploads.multiple.isUploading) return 'Uploading...';
    if (uploadMethod === 'url') return 'Upload from URL';
    return selectedFiles.length > 1 ? `Upload ${selectedFiles.length} Files` : 'Upload File';
  };
  
  // Check if can upload
  const canUpload = () => {
    if (uploadMethod === 'url') return uploadUrl.trim().length > 0;
    return selectedFiles.length > 0 && validationErrors.length === 0;
  };
  
  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  
  // Render upload progress for multiple files
  const renderMultipleUploadProgress = () => {
    if (!uploads.multiple.isUploading || Object.keys(uploads.multiple.progress).length === 0) {
      return null;
    }
    
    return (
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
          Upload Progress
        </h4>
        {Object.entries(uploads.multiple.progress).map(([fileIndex, progress]) => (
          <div key={fileIndex} className="space-y-1">
            <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400">
              <span>File {parseInt(fileIndex) + 1}</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  };
  
  if (!showModal) return null;
  
  return (
    <Modal
      isOpen={showUploadModal}
      onClose={handleClose}
      title="Upload Images"
      size="lg"
    >
      <div className="space-y-6">
        {/* Upload Method Selection */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => dispatch(setUploadMethod('single'))}
            className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              uploadMethod === 'single'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <File className="w-4 h-4 inline-block mr-2" />
            Single File
          </button>
          <button
            onClick={() => dispatch(setUploadMethod('multiple'))}
            className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              uploadMethod === 'multiple'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <ImageIcon className="w-4 h-4 inline-block mr-2" />
            Multiple Files
          </button>
          <button
            onClick={() => dispatch(setUploadMethod('url'))}
            className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              uploadMethod === 'url'
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            <Link className="w-4 h-4 inline-block mr-2" />
            From URL
          </button>
        </div>
        
        {/* Validation Errors */}
        {validationErrors.length > 0 && (
          <Alert
            type="error"
            icon={AlertCircle}
            title="Validation Errors"
            message={
              <ul className="list-disc list-inside space-y-1">
                {validationErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            }
          />
        )}
        
        {/* Upload Errors */}
        {(uploads.single.error || uploads.multiple.error) && (
          <Alert
            type="error"
            icon={AlertCircle}
            title="Upload Error"
            message={uploads.single.error || uploads.multiple.error}
          />
        )}
        
        {uploadMethod === 'url' ? (
          /* URL Upload */
          <div className="space-y-4">
            <Input
              ref={urlInputRef}
              type="url"
              placeholder="Enter image URL..."
              value={uploadUrl}
              onChange={(e) => setUploadUrl(e.target.value)}
              className="w-full"
            />
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Supported formats: JPEG, PNG, WebP, GIF
            </div>
          </div>
        ) : (
          /* File Upload */
          <div className="space-y-4">
            {/* Drop Zone */}
            <div
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragOver
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/20'
                  : 'border-gray-300 dark:border-gray-600 hover:border-teal-400 dark:hover:border-teal-500'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple={uploadMethod === 'multiple'}
                accept={acceptedTypes.join(',')}
                onChange={handleFileInputChange}
                className="hidden"
              />
              
              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                  {isDragOver ? (
                    <Upload className="w-8 h-8 text-teal-500" />
                  ) : (
                    <Camera className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                
                <div>
                  <p className="text-lg font-medium text-gray-900 dark:text-gray-100">
                    {isDragOver ? 'Drop files here' : 'Choose files or drag and drop'}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {uploadMethod === 'multiple' 
                      ? `Up to ${maxFiles} files, max ${formatFileSize(maxFileSize)} each`
                      : `Max ${formatFileSize(maxFileSize)}`
                    }
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    Supported: JPEG, PNG, WebP, GIF
                  </p>
                </div>
              </div>
            </div>
            
            {/* Selected Files */}
            {selectedFiles.length > 0 && (
              <div className="space-y-3">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                  Selected Files ({selectedFiles.length})
                </h4>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {selectedFiles.map((file, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-teal-100 dark:bg-teal-900/30 rounded-lg flex items-center justify-center">
                          <ImageIcon className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate max-w-xs">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {formatFileSize(file.size)}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          const newFiles = selectedFiles.filter((_, i) => i !== index);
                          setSelectedFiles(newFiles);
                        }}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      >
                        <X className="w-4 h-4 text-gray-400" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Upload Progress */}
        {uploads.single.isUploading && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <LoadingSpinner size="sm" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                Uploading... {uploads.single.progress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-teal-500 to-teal-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploads.single.progress}%` }}
              />
            </div>
          </div>
        )}
        
        {renderMultipleUploadProgress()}
        
        {/* Success Message */}
        {uploads.single.result && (
          <Alert
            type="success"
            icon={CheckCircle}
            title="Upload Successful"
            message="Your image has been uploaded successfully!"
          />
        )}
        
        {uploads.multiple.results.length > 0 && (
          <Alert
            type="success"
            icon={CheckCircle}
            title="Upload Complete"
            message={`${uploads.multiple.results.length} file(s) uploaded successfully!`}
          />
        )}
        
        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={uploads.single.isUploading || uploads.multiple.isUploading}
          >
            Cancel
          </Button>
          <Button
            onClick={uploadMethod === 'url' ? handleUrlUpload : handleUpload}
            disabled={!canUpload() || uploads.single.isUploading || uploads.multiple.isUploading}
            className="min-w-32"
          >
            {(uploads.single.isUploading || uploads.multiple.isUploading) && (
              <LoadingSpinner size="sm" className="mr-2" />
            )}
            {getUploadButtonText()}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default ImageUploader;